// Drawing and whiteboard types
export type DrawingTool = "pencil" | "text" | "shape" | "sticky-note" | "mind-map" | "flowchart" | "eraser" | "hand";
export type ShapeType = "rectangle" | "circle" | "triangle" | "arrow" | "line";

export interface DrawingPoint {
  x: number;
  y: number;
  pressure?: number;
  timestamp: number;
}

export interface DrawingStroke {
  id: string;
  tool: DrawingTool;
  points: DrawingPoint[];
  color: string;
  strokeWidth: number;
  fillColor?: string;
  opacity: number;
  timestamp: number;
}

export interface TextElement {
  id: string;
  content: string;
  x: number;
  y: number;
  fontSize: number;
  fontFamily: string;
  color: string;
  width: number;
  height: number;
  timestamp: number;
}

export interface ShapeElement {
  id: string;
  shapeType: ShapeType;
  x: number;
  y: number;
  width: number;
  height: number;
  strokeColor: string;
  fillColor?: string;
  strokeWidth: number;
  opacity: number;
  timestamp: number;
}

export interface StickyNote {
  id: string;
  content: string;
  x: number;
  y: number;
  width: number;
  height: number;
  backgroundColor: string;
  textColor: string;
  timestamp: number;
}

export interface MindMapNode {
  id: string;
  label: string;
  x: number;
  y: number;
  children: string[]; // IDs of child nodes
  parentId?: string;
  timestamp: number;
}

export interface FlowchartNode {
  id: string;
  type: "process" | "decision" | "terminator" | "data";
  label: string;
  x: number;
  y: number;
  width: number;
  height: number;
  timestamp: number;
}

export interface FlowchartConnector {
  id: string;
  fromNodeId: string;
  toNodeId: string;
  label?: string;
  timestamp: number;
}

export interface WhiteboardLayer {
  id: string;
  name: string;
  visible: boolean;
  locked: boolean;
  elements: (DrawingStroke | TextElement | ShapeElement | StickyNote | MindMapNode | FlowchartNode | FlowchartConnector)[];
  zIndex: number;
}

// Website workspace types
export interface WebsiteWindow {
  id: string;
  url: string;
  title: string;
  x: number;
  y: number;
  width: number;
  height: number;
  zIndex: number;
  isMinimized: boolean;
  isMaximized: boolean;
  timestamp: number;
}

// AlgoBot types
export type LearningPhase = "assess" | "teach" | "practice" | "verify" | "reflect";

export interface AlgoBotMessage {
  id: string;
  role: "user" | "algobot" | "system";
  content: string;
  phase: LearningPhase;
  timestamp: number;
  codeSnippet?: string;
}

export interface AlgoBotState {
  sessionId: string;
  problemSlug?: string;
  approachName?: string;
  currentPhase: LearningPhase;
  assessmentScore?: number; // 0-100
  masteredConcepts: string[];
  currentFocus: string;
  messages: AlgoBotMessage[];
  sessionStartTime: number;
  lastActivityTime: number;
  problemAttempts: Map<string, number>;
}

// Overall Focus Zone session
export interface FocusZoneSession {
  id: string;
  timestamp: number;
  lastUpdated: number;
  whiteboard: {
    layers: WhiteboardLayer[];
    zoom: number;
    panX: number;
    panY: number;
  };
  workspace: {
    windows: WebsiteWindow[];
  };
  algoBot: AlgoBotState;
  focusTimerSeconds?: number;
  notes?: string;
}

export interface FocusZoneContextType {
  session: FocusZoneSession;
  updateSession: (updates: Partial<FocusZoneSession>) => void;
  clearSession: () => void;
  autoSave: () => void;
}
