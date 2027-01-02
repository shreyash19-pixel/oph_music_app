
import React, { useState, useRef, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import {
  Home,
  Trophy,
  Music,
  BarChart3,
  Play,
  Phone,
} from "lucide-react";
import "./MobileNavbar.css";

export default function MobileNavbar() {
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const isHomePage = pathname === "/home" || pathname === "/";

  const [activeTooltip, setActiveTooltip] = useState(null);

  const longPressTimer = useRef(null);
  const hideTooltipTimer = useRef(null);
  const longPressTriggered = useRef(false);

  const navItems = [
    { icon: Home, path: "/home", label: "Home" },
    { icon: Trophy, path: "/events/online-music-events", label: "Events" },
    { icon: Music, path: "/find-your-collaborator", label: "Artists" },
    {
      icon: BarChart3,
      path: "/leaderboard/top-music-networking-platform-for-creators",
      label: "Leaderboard",
    },
    {
      icon: Play,
      path: "/resources/music-learning-education",
      label: "Resources",
    },
    { icon: Phone, path: "/contact", label: "Contact" },
  ];

  const getOriginDomainFromCookie = () => {
    if (typeof document === "undefined") return null;

    const match = document.cookie
      .split(";")
      .map((c) => c.trim())
      .find((c) => c.startsWith("oph_origin_domain="));

    return match ? match.split("=")[1] || null : null;
  };

  const navigateWithOrigin = (path) => {
    const hostname = window.location.hostname;
    const protocol = window.location.protocol;

    if (hostname.includes("ophcommunity.org")) {
      const originDomain = getOriginDomainFromCookie();
      const targetDomain = originDomain
        ? originDomain.replace(/^www\./, "")
        : "ophcommunity.com";

      window.location.href = `${protocol}//${targetDomain}${path}`;
      return;
    }

    navigate(path);
  };

  const clearTimers = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    if (hideTooltipTimer.current) {
      clearTimeout(hideTooltipTimer.current);
      hideTooltipTimer.current = null;
    }
  };

  const handlePointerDown = (index, event) => {
    if (event.pointerType === "mouse") return;

    clearTimers();
    longPressTriggered.current = false;

    longPressTimer.current = setTimeout(() => {
      longPressTriggered.current = true;
      setActiveTooltip(index);
    }, 500);
  };

  const handlePointerUp = () => {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }

    // Keep tooltip visible briefly after releasing the finger.
    if (longPressTriggered.current) {
      hideTooltipTimer.current = setTimeout(() => {
        setActiveTooltip(null);
        longPressTriggered.current = false;
      }, 1200);
    }
  };

  const handlePointerCancel = () => {
    clearTimers();
    setActiveTooltip(null);
    longPressTriggered.current = false;
  };

  useEffect(() => {
    return () => clearTimers();
  }, []);

  const containerClass =
    "mobile-bottom-nav lg:hidden fixed bottom-0 left-0 w-full px-6 py-2 flex justify-center bg-black/40 border-t border-gray-800/80 z-50";

  const innerDivClass = isHomePage
    ? "flex justify-around items-center w-full max-w-md bg-[#13161C] border border-gray-800 rounded-2xl py-4 px-3 shadow-2xl relative z-50"
    : "flex justify-around items-center w-full max-w-md bg-[#13161C] border border-gray-800 rounded-2xl py-3 px-3 shadow-2xl";

  return (
    <div className={containerClass}>
      <div className={innerDivClass}>
        {navItems.map((item, index) => {
          const Icon = item.icon;

          const isActive =
            pathname === item.path ||
            (item.path === "/home" && pathname === "/") ||
            (item.path !== "/home" &&
              pathname.startsWith(item.path.split("?")[0]));

          return (
            <div
              key={item.path}
              className="mnav-item"
            >
              {activeTooltip === index && (
                <span className="mnav-tip">{item.label}</span>
              )}
              <button
                type="button"
                onPointerDown={(e) => handlePointerDown(index, e)}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerCancel}
                onContextMenu={(e) => e.preventDefault()}
                onClick={() => {
                  if (longPressTriggered.current) {
                    longPressTriggered.current = false;
                    return; // long press only shows the label
                  }
                  navigateWithOrigin(item.path);
                }}
                aria-label={item.label}
              >
                <Icon
                  size={20}
                  className={isActive ? "scale-110" : "scale-100"}
                />
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
