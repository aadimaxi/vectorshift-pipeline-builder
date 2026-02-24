// ThemeToggle.js — Segmented theme switcher with Moon/Sun/Sparkles icons
import React, { useState, useEffect } from "react";
import { Moon, Sun, Sparkles } from "lucide-react";

const themes = [
    { id: "dark", label: "Dark", icon: Moon },
    { id: "light", label: "Light", icon: Sun },
    { id: "midnight", label: "Midnight", icon: Sparkles },
];

export const ThemeToggle = () => {
    const [activeTheme, setActiveTheme] = useState(() => {
        return localStorage.getItem("theme") || "dark";
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", activeTheme);
        localStorage.setItem("theme", activeTheme);
    }, [activeTheme]);

    return (
        <div className="theme-toggle">
            {themes.map(({ id, label, icon: Icon }) => (
                <button
                    key={id}
                    className={`theme-toggle-btn ${activeTheme === id ? "active" : ""}`}
                    onClick={() => setActiveTheme(id)}
                    title={`${label} theme`}
                >
                    <Icon size={13} strokeWidth={2} />
                    <span>{label}</span>
                </button>
            ))}
        </div>
    );
};
