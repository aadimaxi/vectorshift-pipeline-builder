// toolbar.js — Pipeline toolbar with Lucide icons, grouped by category
import { DraggableNode } from "./draggableNode";
import { ThemeToggle } from "./ThemeToggle";
import {
    Download,
    Bot,
    Upload,
    FileText,
    Calculator,
    GitBranch,
    ClipboardList,
    Timer,
    PenLine,
    Globe,
} from "lucide-react";

const iconStyle = { size: 14, strokeWidth: 2 };

export const PipelineToolbar = () => {
    return (
        <div className="toolbar">
            <div className="toolbar-title">
                <span>⚡ Pipeline Builder</span>
            </div>
            <div className="toolbar-divider" />

            {/* Data */}
            <div className="toolbar-group">
                <span className="toolbar-group-label">Data</span>
                <div className="toolbar-group-items">
                    <DraggableNode type="customInput" label="Input" icon={<Download {...iconStyle} />} title="Receive data into your pipeline" />
                    <DraggableNode type="customOutput" label="Output" icon={<Upload {...iconStyle} />} title="Send data out of your pipeline" />
                    <DraggableNode type="text" label="Text" icon={<FileText {...iconStyle} />} title="Static text value or template" />
                </div>
            </div>

            <div className="toolbar-divider" />

            {/* AI / Logic */}
            <div className="toolbar-group">
                <span className="toolbar-group-label">AI / Logic</span>
                <div className="toolbar-group-items">
                    <DraggableNode type="llm" label="LLM" icon={<Bot {...iconStyle} />} title="Large Language Model inference" />
                    <DraggableNode type="math" label="Math" icon={<Calculator {...iconStyle} />} title="Mathematical operations" />
                    <DraggableNode type="condition" label="Condition" icon={<GitBranch {...iconStyle} />} title="Conditional branching logic" />
                </div>
            </div>

            <div className="toolbar-divider" />

            {/* Utilities */}
            <div className="toolbar-group">
                <span className="toolbar-group-label">Utilities</span>
                <div className="toolbar-group-items">
                    <DraggableNode type="logger" label="Logger" icon={<ClipboardList {...iconStyle} />} title="Log values for debugging" />
                    <DraggableNode type="timer" label="Delay" icon={<Timer {...iconStyle} />} title="Add a time delay between steps" />
                    <DraggableNode type="formatter" label="Formatter" icon={<PenLine {...iconStyle} />} title="Format and transform text" />
                    <DraggableNode type="api" label="API" icon={<Globe {...iconStyle} />} title="Make external API calls" />
                </div>
            </div>

            {/* Spacer to push theme toggle right */}
            <div style={{ flex: 1 }} />

            {/* Theme Toggle */}
            <ThemeToggle />
        </div>
    );
};
