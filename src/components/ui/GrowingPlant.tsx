"use client";

import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDroplet, faSeedling } from "@fortawesome/free-solid-svg-icons";

{/* A little potted sprout for the 404 page.
    The stem draws itself on load, leaves unfurl, and the plant sways.
    Each watering grows a new leaf; the third one makes it bloom.
    Animations live in globals.css and switch off for reduced motion. */}

const MAX_STAGE = 3;
const WATERING_MS = 1050;

type Leaf = {
    x: number;
    y: number;
    rotate: number;
    flip: boolean;
    scale: number;
    delay: number;
    stage: number; // Watering stage this leaf appears at
};

const LEAVES: Leaf[] = [
    { x: 100, y: 142, rotate: -20, flip: false, scale: 1, delay: 1.0, stage: 0 },
    { x: 100, y: 128, rotate: 20, flip: true, scale: 1, delay: 1.2, stage: 0 },
    { x: 101, y: 108, rotate: -28, flip: false, scale: 0.85, delay: 0, stage: 1 },
    { x: 99, y: 94, rotate: 28, flip: true, scale: 0.75, delay: 0, stage: 2 },
];

const STATUS: Record<number, string> = {
    0: "",
    1: "A new leaf! It likes that.",
    2: "Growing nicely...",
    3: "It bloomed! Thanks for helping it grow.",
};

export default function GrowingPlant() {
    const [stage, setStage] = useState(0);
    const [isWatering, setIsWatering] = useState(false);
    const [waterCount, setWaterCount] = useState(0);
    const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    useEffect(() => {
        return () => {
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
        };
    }, []);

    const isFullyGrown = stage >= MAX_STAGE;

    const handleWater = () => {
        if (isWatering || isFullyGrown) return;

        setIsWatering(true);
        setWaterCount((count) => count + 1);

        timeoutRef.current = setTimeout(() => {
            setStage((current) => Math.min(current + 1, MAX_STAGE));
            setIsWatering(false);
        }, WATERING_MS);
    };

    return (
        <div className="flex flex-col items-center gap-4">

            <svg
                viewBox="0 0 200 240"
                role="img"
                aria-label={
                    isFullyGrown
                        ? "A smiling flower pot with a blooming flower and a 404 plant marker"
                        : "A smiling flower pot with a small sprout and a 404 plant marker"
                }
                className="w-[200px] h-auto md:w-[260px] overflow-visible"
            >

                {/* Ground Shadow */}
                <ellipse cx="100" cy="232" rx="48" ry="5" className="fill-cardDark/10" />

                {/* Plant (sways as one piece) */}
                <g className="plant-sway">

                    {/* Stem */}
                    <path
                        className="plant-stem stroke-accent"
                        d="M100 170 C 97 148, 104 124, 100 104 C 97 90, 101 80, 100 72"
                        pathLength={1}
                        fill="none"
                        strokeWidth="4"
                        strokeLinecap="round"
                    />

                    {/* Leaves */}
                    {LEAVES.filter((leaf) => leaf.stage <= stage).map((leaf) => (
                        <g
                            key={`${leaf.x}-${leaf.y}`}
                            transform={`translate(${leaf.x} ${leaf.y}) rotate(${leaf.rotate}) scale(${leaf.flip ? -leaf.scale : leaf.scale} ${leaf.scale})`}
                        >
                            <g className="plant-leaf" style={{ animationDelay: `${leaf.delay}s` }}>
                                <path
                                    d="M0 0 C 8 -10, 26 -12, 34 -4 C 26 6, 8 8, 0 0 Z"
                                    className="fill-accent"
                                />
                                <path
                                    d="M3 -0.5 C 12 -3, 22 -5, 30 -4"
                                    fill="none"
                                    strokeWidth="1.2"
                                    strokeLinecap="round"
                                    className="stroke-hover/70"
                                />
                            </g>
                        </g>
                    ))}

                    {/* Bud, then Flower once fully grown */}
                    {isFullyGrown ? (
                        <g className="plant-bloom" key="flower">
                            {[0, 72, 144, 216, 288].map((angle) => (
                                <ellipse
                                    key={angle}
                                    cx="100"
                                    cy="62"
                                    rx="6"
                                    ry="10"
                                    transform={`rotate(${angle} 100 72)`}
                                    fill="#d99a7a"
                                />
                            ))}
                            <circle cx="100" cy="72" r="5.5" className="fill-highlight" />
                        </g>
                    ) : (
                        <g className="plant-bloom" key="bud" style={{ animationDelay: "1.4s" }}>
                            <ellipse cx="100" cy="69" rx="4" ry="5.5" className="fill-accent" />
                        </g>
                    )}
                </g>

                {/* Water Drops */}
                {isWatering && (
                    <g key={waterCount}>
                        {[
                            { x: 80, delay: 0 },
                            { x: 120, delay: 0.15 },
                            { x: 92, delay: 0.3 },
                        ].map((drop) => (
                            // Position on the wrapper; the CSS fall animation moves the inner drop
                            <g key={drop.x} transform={`translate(${drop.x} 62)`}>
                                <path
                                    className="plant-drop"
                                    style={{ animationDelay: `${drop.delay}s` }}
                                    d="M0 -6 C 3 -2, 4 1, 0 4 C -4 1, -3 -2, 0 -6 Z"
                                    fill="#8fb3c9"
                                />
                            </g>
                        ))}
                    </g>
                )}

                {/* 404 Plant Marker */}
                <line x1="70" y1="152" x2="70" y2="172" strokeWidth="2" strokeLinecap="round" className="stroke-border" />
                <rect x="56" y="138" width="28" height="16" rx="3" strokeWidth="1.5" className="fill-surface stroke-border" />
                <text
                    x="70"
                    y="149.5"
                    textAnchor="middle"
                    fontSize="9"
                    fontWeight="700"
                    className="fill-highlight font-heading1"
                >
                    404
                </text>

                {/* Soil */}
                <ellipse cx="100" cy="172" rx="40" ry="6" className="fill-cardDark" />

                {/* Pot Rim */}
                <rect x="54" y="166" width="92" height="16" rx="4" fill="#5e2610" />

                {/* Pot Body */}
                <path d="M60 182 L140 182 L132 228 Q131 231 128 231 L72 231 Q69 231 68 228 Z" className="fill-highlight" />

                {/* Pot Face */}
                {isFullyGrown ? (
                    <>
                        <path d="M85 202 Q88 198 91 202" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-surface" />
                        <path d="M109 202 Q112 198 115 202" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-surface" />
                    </>
                ) : (
                    <>
                        <circle cx="88" cy="201" r="2.2" className="fill-surface" />
                        <circle cx="112" cy="201" r="2.2" className="fill-surface" />
                    </>
                )}
                <path d="M94 207 Q100 212 106 207" fill="none" strokeWidth="2" strokeLinecap="round" className="stroke-surface" />
                <ellipse cx="81" cy="207" rx="4" ry="2.2" fill="#d99a7a" opacity="0.7" />
                <ellipse cx="119" cy="207" rx="4" ry="2.2" fill="#d99a7a" opacity="0.7" />
            </svg>

            {/* Water Button */}
            <button
                type="button"
                onClick={handleWater}
                disabled={isWatering || isFullyGrown}
                className="
                    link-button link-button-secondary
                    disabled:opacity-60 disabled:pointer-events-none
                "
            >
                <FontAwesomeIcon
                    icon={isFullyGrown ? faSeedling : faDroplet}
                    className="link-button-icon"
                    aria-hidden="true"
                />
                {isFullyGrown ? "Fully Grown" : isWatering ? "Watering..." : "Water the Plant"}
            </button>

            {/* Growth Status */}
            <p
                role="status"
                aria-live="polite"
                className="min-h-[1.5rem] colored-body-text text-center"
            >
                {STATUS[stage]}
            </p>
        </div>
    );
}
