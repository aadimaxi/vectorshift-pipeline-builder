// submit.js — Sends pipeline to backend API and shows result in styled modal
import React, { useState } from "react";
import { useStore } from "./store";
import { shallow } from "zustand/shallow";
import {
    CheckCircle2,
    XCircle,
    Workflow,
    GitFork,
    AlertTriangle,
    X,
    Zap,
} from "lucide-react";

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleSubmit = async () => {
        setLoading(true);
        try {
            const response = await fetch("http://localhost:8000/pipelines/parse", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ nodes, edges }),
            });

            if (!response.ok) {
                throw new Error(`Server error: ${response.status}`);
            }

            const data = await response.json();
            setResult({ ...data, error: null });
        } catch (err) {
            setResult({
                num_nodes: nodes.length,
                num_edges: edges.length,
                is_dag: null,
                error: err.message,
            });
        } finally {
            setLoading(false);
        }
    };

    const isDisabled = edges.length === 0 && !loading;

    return (
        <>
            <div className="submit-floating">
                <div className="submit-tooltip-wrap">
                    <button
                        className="submit-btn"
                        onClick={handleSubmit}
                        disabled={isDisabled || loading}
                    >
                        {loading ? (
                            <span className="submit-spinner" />
                        ) : (
                            <Zap size={16} />
                        )}
                        {loading ? "Analyzing..." : "Submit Pipeline"}
                    </button>
                    {isDisabled && (
                        <span className="submit-tooltip">
                            Pipeline must contain at least 1 edge
                        </span>
                    )}
                </div>
            </div>

            {/* Result Modal */}
            {result && (
                <div className="result-overlay" onClick={() => setResult(null)}>
                    <div className="result-modal" onClick={(e) => e.stopPropagation()}>
                        {/* Close button */}
                        <button
                            className="result-close"
                            onClick={() => setResult(null)}
                        >
                            <X size={18} />
                        </button>

                        {/* Status icon */}
                        <div
                            className={`result-status-icon ${result.error
                                ? "status-error"
                                : result.is_dag
                                    ? "status-success"
                                    : "status-warning"
                                }`}
                        >
                            {result.error ? (
                                <AlertTriangle size={32} />
                            ) : result.is_dag ? (
                                <CheckCircle2 size={32} />
                            ) : (
                                <XCircle size={32} />
                            )}
                        </div>

                        {/* Title */}
                        <h2 className="result-title">
                            {result.error
                                ? "Connection Error"
                                : result.is_dag
                                    ? "Valid Pipeline"
                                    : "Invalid Pipeline"}
                        </h2>
                        <p className="result-subtitle">
                            {result.error
                                ? "Could not reach the backend server"
                                : result.is_dag
                                    ? "Your pipeline is a valid DAG — no cycles detected"
                                    : "Cycle detected — your pipeline has a circular dependency"}
                        </p>

                        {/* Stats */}
                        {!result.error && (
                            <div className="result-stats">
                                <div className="result-stat-card">
                                    <div className="result-stat-icon">
                                        <Workflow size={18} />
                                    </div>
                                    <div className="result-stat-info">
                                        <span className="result-stat-value">{result.num_nodes}</span>
                                        <span className="result-stat-label">Nodes</span>
                                    </div>
                                </div>

                                <div className="result-stat-card">
                                    <div className="result-stat-icon">
                                        <GitFork size={18} />
                                    </div>
                                    <div className="result-stat-info">
                                        <span className="result-stat-value">{result.num_edges}</span>
                                        <span className="result-stat-label">Edges</span>
                                    </div>
                                </div>

                                <div className="result-stat-card">
                                    <div
                                        className={`result-stat-icon ${result.is_dag ? "stat-success" : "stat-error"
                                            }`}
                                    >
                                        {result.is_dag ? (
                                            <CheckCircle2 size={18} />
                                        ) : (
                                            <XCircle size={18} />
                                        )}
                                    </div>
                                    <div className="result-stat-info">
                                        <span className="result-stat-value">
                                            {result.is_dag ? "Yes" : "No"}
                                        </span>
                                        <span className="result-stat-label">Is DAG</span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* Error detail */}
                        {result.error && (
                            <div className="result-error-detail">
                                <code>{result.error}</code>
                            </div>
                        )}

                        {/* Cycle warning */}
                        {!result.error && !result.is_dag && (
                            <div className="result-cycle-warning">
                                <AlertTriangle size={14} />
                                <span>Error: Cycle detected</span>
                            </div>
                        )}

                        {/* Close button */}
                        <button
                            className="result-done-btn"
                            onClick={() => setResult(null)}
                        >
                            Done
                        </button>
                    </div>
                </div>
            )}
        </>
    );
};
