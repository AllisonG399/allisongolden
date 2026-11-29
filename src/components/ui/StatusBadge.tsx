type StatusBadgeProps = {
    label?: string;
    className?: string;
};

{/* Pill with a spinning ring - matches the Education "In Progress" badge */}
export default function StatusBadge({
    label = "In Progress",
    className = "",
}: StatusBadgeProps) {
    return (
        <span
            className={`
                inline-flex flex-row items-center shrink-0
                py-1 px-2
                rounded-lg bg-accent/10
                border border-border/20
                ${className}
            `}
        >

            {/* Animated Loader */}
            <span
                aria-hidden="true"
                className="
                    h-4 w-4 rounded-full
                    border-2 border-accent/30 border-t-accent
                    animate-[spin_2s_linear_infinite]
                    md:h-5 md:w-5
                "
            />

            <span className="
                ps-2
                font-body font-bold text-accent text-xs
                md:text-sm
                "
            >
                {label}
            </span>
        </span>
    );
}
