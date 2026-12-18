import { Link } from "react-router-dom";
import { LiquidGlass } from "./liquid-glass_component/LiquidGlass";

export default function GlassLink({ to, className = "", children }) {
    return (
        <LiquidGlass
            className="glass-link-surface"
            tone="dark"
            tint={0.16}
            blur={5}
            distortion={35}
            radius={50}
        >
            <Link to={to} className={`btn glass-link ${className}`}>
                {children}
            </Link>
        </LiquidGlass>
    );
}
