package dsa.tracer;

import java.lang.reflect.Array;
import java.lang.reflect.Field;
import java.lang.reflect.Modifier;
import java.util.*;
import java.util.concurrent.atomic.AtomicInteger;

public final class ValueSerializer {
    private ValueSerializer() {}

    public static Map<String, Object> serialize(
            Object value,
            Map<String, Object> heap,
            AtomicInteger refGen,
            IdentityHashMap<Object, String> identities) {
        return serialize(value, heap, refGen, identities, Collections.newSetFromMap(new IdentityHashMap<>()));
    }

    private static Map<String, Object> serialize(
            Object value,
            Map<String, Object> heap,
            AtomicInteger refGen,
            IdentityHashMap<Object, String> identities,
            Set<Object> visiting) {
        Map<String, Object> node = new LinkedHashMap<>();

        if (value == null) {
            node.put("kind", "null");
            return node;
        }

        Class<?> type = value.getClass();

        if (type.isPrimitive() || value instanceof Number || value instanceof Boolean || value instanceof Character) {
            node.put("kind", "primitive");
            node.put("type", type.getSimpleName());
            node.put("value", value);
            return node;
        }

        if (value instanceof String s) {
            node.put("kind", "string");
            node.put("value", s);
            return node;
        }

        if (type.isArray()) {
            String refId = identities.computeIfAbsent(value, ignored -> "arr@" + refGen.getAndIncrement());
            if (visiting.contains(value)) return refNode(type.getComponentType().getSimpleName() + "[]", refId);
            visiting.add(value);
            node.put("kind", "array");
            node.put("refId", refId);
            node.put("type", type.getComponentType().getSimpleName() + "[]");
            List<Map<String, Object>> elements = new ArrayList<>();
            int len = Array.getLength(value);
            for (int i = 0; i < len; i++) {
                elements.add(serialize(Array.get(value, i), heap, refGen, identities, visiting));
            }
            node.put("elements", elements);
            node.put("label", refId);
            heap.put(refId, node);
            visiting.remove(value);
            return node;
        }

        if (isListNode(type)) {
            return serializeListNode(value, heap, refGen, identities, visiting);
        }

        // Use public Collection/Map interfaces to avoid InaccessibleObjectException
        // when reflecting on java.util internals under Java 9+ module system.
        if (value instanceof Map<?, ?> map) {
            String refId = identities.computeIfAbsent(value, ignored -> "map@" + refGen.getAndIncrement());
            if (visiting.contains(value)) return refNode(type.getSimpleName(), refId);
            visiting.add(value);
            node.put("kind", "object");
            node.put("refId", refId);
            node.put("type", type.getSimpleName());
            Map<String, Object> fields = new LinkedHashMap<>();
            for (Map.Entry<?, ?> entry : map.entrySet()) {
                String key = String.valueOf(entry.getKey());
                fields.put(key, serialize(entry.getValue(), heap, refGen, identities, visiting));
            }
            node.put("fields", fields);
            node.put("size", map.size());
            heap.put(refId, node);
            visiting.remove(value);
            return node;
        }

        if (value instanceof Collection<?> coll) {
            String refId = identities.computeIfAbsent(value, ignored -> "col@" + refGen.getAndIncrement());
            if (visiting.contains(value)) return refNode(type.getSimpleName(), refId);
            visiting.add(value);
            node.put("kind", "array");
            node.put("refId", refId);
            node.put("type", type.getSimpleName());
            List<Map<String, Object>> elements = new ArrayList<>();
            for (Object elem : coll) {
                elements.add(serialize(elem, heap, refGen, identities, visiting));
            }
            node.put("elements", elements);
            node.put("label", refId);
            heap.put(refId, node);
            visiting.remove(value);
            return node;
        }

        String refId = identities.computeIfAbsent(value, ignored -> "obj@" + refGen.getAndIncrement());
        if (visiting.contains(value)) return refNode(type.getSimpleName(), refId);
        visiting.add(value);
        node.put("kind", "object");
        node.put("refId", refId);
        node.put("type", type.getSimpleName());
        Map<String, Object> fields = new LinkedHashMap<>();
        for (Field f : getAllFields(type)) {
            if (Modifier.isStatic(f.getModifiers())) continue;
            try {
                f.setAccessible(true);
                fields.put(f.getName(), serialize(f.get(value), heap, refGen, identities, visiting));
            } catch (IllegalAccessException | RuntimeException ignored) {
            }
        }
        node.put("fields", fields);
        heap.put(refId, node);
        visiting.remove(value);
        return node;
    }

    private static Map<String, Object> refNode(String type, String refId) {
        Map<String, Object> node = new LinkedHashMap<>();
        node.put("kind", "ref");
        node.put("refId", refId);
        node.put("type", type);
        node.put("label", refId);
        return node;
    }

    private static boolean isListNode(Class<?> type) {
        boolean hasVal = false;
        boolean hasNext = false;
        for (Field f : getAllFields(type)) {
            if (f.getName().equals("val")) hasVal = true;
            if (f.getName().equals("next")) hasNext = true;
        }
        return hasVal && hasNext;
    }

    private static Map<String, Object> serializeListNode(
            Object value,
            Map<String, Object> heap,
            AtomicInteger refGen,
            IdentityHashMap<Object, String> identities,
            Set<Object> visiting) {
        Map<String, Object> node = new LinkedHashMap<>();
        String refId = identities.computeIfAbsent(value, ignored -> "node@" + refGen.getAndIncrement());
        if (visiting.contains(value)) return refNode(value.getClass().getSimpleName(), refId);
        visiting.add(value);
        node.put("kind", "listNode");
        node.put("refId", refId);
        node.put("type", value.getClass().getSimpleName());
        Map<String, Object> fields = new LinkedHashMap<>();
        for (Field f : getAllFields(value.getClass())) {
            if (Modifier.isStatic(f.getModifiers())) continue;
            f.setAccessible(true);
            try {
                Object fv = f.get(value);
                if (f.getName().equals("next") && fv != null) {
                    fields.put("next", serialize(fv, heap, refGen, identities, visiting));
                } else {
                    fields.put(f.getName(), serialize(fv, heap, refGen, identities, visiting));
                }
            } catch (IllegalAccessException ignored) {
            }
        }
        node.put("fields", fields);
        heap.put(refId, node);
        visiting.remove(value);
        return node;
    }

    private static List<Field> getAllFields(Class<?> type) {
        List<Field> fields = new ArrayList<>();
        while (type != null && type != Object.class) {
            fields.addAll(Arrays.asList(type.getDeclaredFields()));
            type = type.getSuperclass();
        }
        return fields;
    }
}
