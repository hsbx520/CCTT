import { jsxDEV } from "react/jsx-dev-runtime";
import React, { useState, useEffect, useRef } from "react";
import { createRoot } from "react-dom/client";
import { Shield, Cpu, Lock, ChevronDown, Rocket, Wallet, Twitter, Send, MessagesSquare, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Stars, Float } from "@react-three/drei";
import * as THREE from "three";
const FadeIn = ({ children, delay = 0, direction = "up" }) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };
  return /* @__PURE__ */ jsxDEV(
    motion.div,
    {
      initial: { opacity: 0, ...directions[direction] },
      whileInView: { opacity: 1, x: 0, y: 0 },
      viewport: { once: true, margin: "-100px" },
      transition: { duration: 0.7, delay, ease: "easeOut" },
      children
    },
    void 0,
    false,
    {
      fileName: "<stdin>",
      lineNumber: 19,
      columnNumber: 9
    }
  );
};
const XLogo3D = () => {
  const groupRef = useRef();
  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.3;
      groupRef.current.rotation.z = Math.sin(state.clock.elapsedTime * 0.5) * 0.1;
    }
  });
  const materialArgs = {
    color: "#00f0ff",
    metalness: 0.9,
    roughness: 0.1,
    emissive: "#00f0ff",
    emissiveIntensity: 0.6,
    clearcoat: 1
  };
  return /* @__PURE__ */ jsxDEV("group", { ref: groupRef, scale: 1.5, children: /* @__PURE__ */ jsxDEV(Float, { speed: 2, rotationIntensity: 0.5, floatIntensity: 1, children: [
    /* @__PURE__ */ jsxDEV("mesh", { rotation: [0, 0, Math.PI / 4], children: [
      /* @__PURE__ */ jsxDEV("boxGeometry", { args: [0.5, 4, 0.5] }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 55,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("meshPhysicalMaterial", { ...materialArgs }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 56,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 54,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV("mesh", { rotation: [0, 0, -Math.PI / 4], children: [
      /* @__PURE__ */ jsxDEV("boxGeometry", { args: [0.5, 4, 0.5] }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 60,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("meshPhysicalMaterial", { ...materialArgs }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 61,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 59,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV("mesh", { children: [
      /* @__PURE__ */ jsxDEV("sphereGeometry", { args: [0.6, 32, 32] }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 65,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("meshBasicMaterial", { color: "#ffffff", transparent: true, opacity: 0.8 }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 66,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 64,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 52,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 51,
    columnNumber: 9
  });
};
const Navbar = () => {
  return /* @__PURE__ */ jsxDEV("nav", { className: "fixed w-full z-50 glass top-0 transition-all duration-300", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-center h-20", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 cursor-pointer", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded bg-brand flex items-center justify-center text-black font-bold font-heading", children: "X" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 81,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("span", { className: "font-heading font-bold text-2xl tracking-wider text-white", children: "XCHAT" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 82,
        columnNumber: 25
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 80,
      columnNumber: 21
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "hidden md:flex items-center space-x-8", children: [
      /* @__PURE__ */ jsxDEV("a", { href: "#about", className: "text-sm font-medium hover:text-brand transition-colors", children: "About" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 86,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("a", { href: "#presale", className: "text-sm font-medium hover:text-brand transition-colors", children: "Presale" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 87,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("a", { href: "#tokenomics", className: "text-sm font-medium hover:text-brand transition-colors", children: "Tokenomics" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 88,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("a", { href: "#roadmap", className: "text-sm font-medium hover:text-brand transition-colors", children: "Roadmap" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 89,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("a", { href: "#faq", className: "text-sm font-medium hover:text-brand transition-colors", children: "FAQ" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 90,
        columnNumber: 25
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 85,
      columnNumber: 21
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "flex items-center", children: /* @__PURE__ */ jsxDEV("button", { className: "btn-glow bg-white text-black px-6 py-2.5 rounded-full font-semibold text-sm flex items-center gap-2 hover:bg-gray-200 transition-colors", children: [
      /* @__PURE__ */ jsxDEV(Wallet, { size: 16 }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 95,
        columnNumber: 29
      }),
      /* @__PURE__ */ jsxDEV("span", { className: "hidden sm:inline", children: "Connect Wallet" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 96,
        columnNumber: 29
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 94,
      columnNumber: 25
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 93,
      columnNumber: 21
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 79,
    columnNumber: 17
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 78,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 77,
    columnNumber: 9
  });
};
const Hero = () => {
  return /* @__PURE__ */ jsxDEV("section", { className: "relative min-h-screen flex items-center pt-20 overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "absolute top-1/4 left-1/4 w-96 h-96 bg-brand/20 rounded-full blur-[120px] pointer-events-none" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 109,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-1/4 right-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 110,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid lg:grid-cols-2 gap-12 items-center relative z-10", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "order-2 lg:order-1 pt-10 lg:pt-0 text-center lg:text-left", children: [
        /* @__PURE__ */ jsxDEV(FadeIn, { children: /* @__PURE__ */ jsxDEV("div", { className: "inline-flex items-center gap-2 px-3 py-1 rounded-full border border-brand/30 bg-brand/10 text-brand text-xs font-mono mb-6 uppercase tracking-widest", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "w-2 h-2 rounded-full bg-brand animate-pulse" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 116,
            columnNumber: 29
          }),
          "Protocol v4.1 Live"
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 115,
          columnNumber: 25
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 114,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV(FadeIn, { delay: 0.1, children: /* @__PURE__ */ jsxDEV("h1", { className: "text-5xl sm:text-6xl lg:text-7xl font-heading font-bold leading-[1.1] mb-6", children: [
          "The Future of ",
          /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 122,
            columnNumber: 43
          }),
          /* @__PURE__ */ jsxDEV("span", { className: "text-gradient", children: "Unchained" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 123,
            columnNumber: 29
          }),
          /* @__PURE__ */ jsxDEV("br", {}, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 123,
            columnNumber: 77
          }),
          "Communication."
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 121,
          columnNumber: 25
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 120,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV(FadeIn, { delay: 0.2, children: /* @__PURE__ */ jsxDEV("p", { className: "text-lg sm:text-xl text-gray-400 mb-8 max-w-2xl mx-auto lg:mx-0", children: "No Phone Number. No Limits. End-to-End Encryption powered by the X Ecosystem. The ultimate decentralized messaging layer." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 128,
          columnNumber: 25
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 127,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV(FadeIn, { delay: 0.3, children: /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4", children: [
          /* @__PURE__ */ jsxDEV("button", { className: "w-full sm:w-auto px-8 py-4 rounded-full bg-brand text-black font-bold text-lg hover:bg-brand-dark transition-all btn-glow shadow-[0_0_20px_rgba(0,240,255,0.4)]", children: "Join Presale" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 134,
            columnNumber: 29
          }),
          /* @__PURE__ */ jsxDEV("button", { className: "w-full sm:w-auto px-8 py-4 rounded-full border border-gray-700 bg-surface2/50 hover:bg-surface2 text-white font-semibold text-lg transition-all flex items-center justify-center gap-2", children: [
            "Read Whitepaper ",
            /* @__PURE__ */ jsxDEV(Rocket, { size: 18 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 138,
              columnNumber: 49
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 137,
            columnNumber: 29
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 133,
          columnNumber: 25
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 132,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 113,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "order-1 lg:order-2 h-[50vh] lg:h-[80vh] w-full relative", children: /* @__PURE__ */ jsxDEV(Canvas, { camera: { position: [0, 0, 8], fov: 45 }, children: [
        /* @__PURE__ */ jsxDEV("ambientLight", { intensity: 0.2 }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 146,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV("directionalLight", { position: [10, 10, 10], intensity: 1.5 }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 147,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV("pointLight", { position: [-10, -10, -10], color: "#00f0ff", intensity: 2 }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 148,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV(Stars, { radius: 100, depth: 50, count: 3e3, factor: 4, saturation: 0, fade: true, speed: 1 }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 149,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV(XLogo3D, {}, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 150,
          columnNumber: 25
        }),
        /* @__PURE__ */ jsxDEV(OrbitControls, { enableZoom: false, enablePan: false, autoRotate: true, autoRotateSpeed: 0.5 }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 151,
          columnNumber: 25
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 145,
        columnNumber: 21
      }) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 144,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 112,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 107,
    columnNumber: 9
  });
};
const Presale = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 12, hours: 8, minutes: 45, seconds: 30 });
  const [amount, setAmount] = useState("");
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1e3);
    return () => clearInterval(timer);
  }, []);
  return /* @__PURE__ */ jsxDEV("section", { id: "presale", className: "py-24 relative z-10", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxDEV(FadeIn, { children: /* @__PURE__ */ jsxDEV("div", { className: "text-center mb-12", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl md:text-5xl font-heading font-bold mb-4", children: [
        "Initial Token ",
        /* @__PURE__ */ jsxDEV("span", { className: "text-brand", children: "Offering" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 181,
          columnNumber: 104
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 181,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("p", { className: "text-gray-400", children: "Secure your position in the future of communication." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 182,
        columnNumber: 25
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 180,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 179,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV(FadeIn, { delay: 0.2, children: /* @__PURE__ */ jsxDEV("div", { className: "glass-card rounded-3xl p-8 md:p-12 relative overflow-hidden", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute -top-24 -right-24 w-48 h-48 bg-brand/20 blur-[80px] rounded-full" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 189,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-2 gap-12", children: [
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("div", { className: "mb-8", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between items-end mb-2", children: /* @__PURE__ */ jsxDEV("span", { className: "text-sm font-medium text-gray-400", children: "Stage 1 Ending Soon" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 196,
              columnNumber: 41
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 195,
              columnNumber: 37
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4", children: Object.entries(timeLeft).map(([unit, value]) => /* @__PURE__ */ jsxDEV("div", { className: "flex flex-col items-center", children: [
              /* @__PURE__ */ jsxDEV("div", { className: "w-14 h-14 bg-surface rounded-lg border border-gray-800 flex items-center justify-center text-2xl font-mono font-bold text-white shadow-inner", children: value.toString().padStart(2, "0") }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 201,
                columnNumber: 49
              }),
              /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-gray-500 mt-2 uppercase tracking-wider", children: unit }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 204,
                columnNumber: 49
              })
            ] }, unit, true, {
              fileName: "<stdin>",
              lineNumber: 200,
              columnNumber: 45
            })) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 198,
              columnNumber: 37
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 194,
            columnNumber: 33
          }),
          /* @__PURE__ */ jsxDEV("div", { children: [
            /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-sm mb-2", children: [
              /* @__PURE__ */ jsxDEV("span", { className: "text-gray-400", children: "Total Raised" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 212,
                columnNumber: 41
              }),
              /* @__PURE__ */ jsxDEV("span", { className: "font-bold text-white", children: [
                "$2,500,000 ",
                /* @__PURE__ */ jsxDEV("span", { className: "text-gray-500 font-normal", children: "/ $5M" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 213,
                  columnNumber: 91
                })
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 213,
                columnNumber: 41
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 211,
              columnNumber: 37
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "w-full bg-surface rounded-full h-4 border border-gray-800 p-0.5", children: /* @__PURE__ */ jsxDEV("div", { className: "bg-gradient-to-r from-blue-600 to-brand h-full rounded-full w-[75%] relative", children: /* @__PURE__ */ jsxDEV("div", { className: "absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 w-4 h-4 bg-white rounded-full shadow-[0_0_10px_#00f0ff]" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 217,
              columnNumber: 45
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 216,
              columnNumber: 41
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 215,
              columnNumber: 37
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "flex justify-between text-xs text-gray-500 mt-2", children: [
              /* @__PURE__ */ jsxDEV("span", { children: "75% Complete" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 221,
                columnNumber: 41
              }),
              /* @__PURE__ */ jsxDEV("span", { children: "1 XCHAT = $0.05" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 222,
                columnNumber: 41
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 220,
              columnNumber: 37
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 210,
            columnNumber: 33
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 193,
          columnNumber: 29
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "bg-surface/50 rounded-2xl p-6 border border-gray-800", children: [
          /* @__PURE__ */ jsxDEV("h3", { className: "text-xl font-heading font-bold mb-6", children: "Buy XCHAT" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 229,
            columnNumber: 33
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: [
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("label", { className: "text-xs text-gray-400 mb-1 block", children: "Pay with" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 233,
                columnNumber: 41
              }),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center bg-surface rounded-lg border border-gray-700 p-2 focus-within:border-brand transition-colors", children: [
                /* @__PURE__ */ jsxDEV("select", { className: "bg-transparent text-white outline-none pr-4 border-r border-gray-700 cursor-pointer", children: [
                  /* @__PURE__ */ jsxDEV("option", { value: "sol", children: "SOL" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 236,
                    columnNumber: 49
                  }),
                  /* @__PURE__ */ jsxDEV("option", { value: "eth", children: "ETH" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 237,
                    columnNumber: 49
                  }),
                  /* @__PURE__ */ jsxDEV("option", { value: "usdt", children: "USDT" }, void 0, false, {
                    fileName: "<stdin>",
                    lineNumber: 238,
                    columnNumber: 49
                  })
                ] }, void 0, true, {
                  fileName: "<stdin>",
                  lineNumber: 235,
                  columnNumber: 45
                }),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "number",
                    placeholder: "0.0",
                    className: "bg-transparent text-right w-full text-white outline-none px-4 font-mono",
                    value: amount,
                    onChange: (e) => setAmount(e.target.value)
                  },
                  void 0,
                  false,
                  {
                    fileName: "<stdin>",
                    lineNumber: 240,
                    columnNumber: 45
                  }
                )
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 234,
                columnNumber: 41
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 232,
              columnNumber: 37
            }),
            /* @__PURE__ */ jsxDEV("div", { className: "flex justify-center my-2 text-gray-600", children: /* @__PURE__ */ jsxDEV(ChevronDown, { size: 20 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 251,
              columnNumber: 41
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 250,
              columnNumber: 37
            }),
            /* @__PURE__ */ jsxDEV("div", { children: [
              /* @__PURE__ */ jsxDEV("label", { className: "text-xs text-gray-400 mb-1 block", children: "Receive (Est.)" }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 255,
                columnNumber: 41
              }),
              /* @__PURE__ */ jsxDEV("div", { className: "flex items-center bg-surface rounded-lg border border-gray-700 p-3", children: [
                /* @__PURE__ */ jsxDEV("span", { className: "text-brand font-bold", children: "XCHAT" }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 257,
                  columnNumber: 45
                }),
                /* @__PURE__ */ jsxDEV(
                  "input",
                  {
                    type: "text",
                    readOnly: true,
                    value: amount ? (amount * 1e3).toLocaleString() : "0",
                    className: "bg-transparent text-right w-full text-white outline-none px-2 font-mono"
                  },
                  void 0,
                  false,
                  {
                    fileName: "<stdin>",
                    lineNumber: 258,
                    columnNumber: 45
                  }
                )
              ] }, void 0, true, {
                fileName: "<stdin>",
                lineNumber: 256,
                columnNumber: 41
              })
            ] }, void 0, true, {
              fileName: "<stdin>",
              lineNumber: 254,
              columnNumber: 37
            }),
            /* @__PURE__ */ jsxDEV("button", { className: "w-full py-4 rounded-lg bg-brand text-black font-bold mt-4 hover:bg-brand-dark transition-colors shadow-[0_0_15px_rgba(0,240,255,0.2)]", children: "Contribute Now" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 267,
              columnNumber: 37
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 231,
            columnNumber: 33
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 228,
          columnNumber: 29
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 191,
        columnNumber: 25
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 187,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 186,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 178,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 177,
    columnNumber: 9
  });
};
const Features = () => {
  const features = [
    {
      icon: /* @__PURE__ */ jsxDEV(Shield, { size: 32, className: "text-brand" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 283,
        columnNumber: 19
      }),
      title: "Privacy First",
      desc: "No SIM card required. Login purely via X credentials or Web3 wallet. Zero metadata retention.",
      delay: 0.1
    },
    {
      icon: /* @__PURE__ */ jsxDEV(Cpu, { size: 32, className: "text-blue-500" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 289,
        columnNumber: 19
      }),
      title: "AI Integration",
      desc: "Built-in Grok 4.1 assistance. Real-time translation, context summarization, and smart replies.",
      delay: 0.2
    },
    {
      icon: /* @__PURE__ */ jsxDEV(Lock, { size: 32, className: "text-indigo-400" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 295,
        columnNumber: 19
      }),
      title: "Hyper-Secure",
      desc: "Rust-based custom encryption layer. Post-quantum cryptographic algorithms ensuring future-proof security.",
      delay: 0.3
    }
  ];
  return /* @__PURE__ */ jsxDEV("section", { id: "about", className: "py-24 relative", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxDEV(FadeIn, { children: /* @__PURE__ */ jsxDEV("div", { className: "text-center mb-16", children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl md:text-5xl font-heading font-bold mb-4", children: [
        "Beyond ",
        /* @__PURE__ */ jsxDEV("span", { className: "text-gradient-brand", children: "Messaging" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 307,
          columnNumber: 97
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 307,
        columnNumber: 25
      }),
      /* @__PURE__ */ jsxDEV("p", { className: "text-gray-400 max-w-2xl mx-auto", children: "Built from the ground up to solve the vulnerabilities of legacy communication networks." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 308,
        columnNumber: 25
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 306,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 305,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-3 gap-8", children: features.map((f, i) => /* @__PURE__ */ jsxDEV(FadeIn, { delay: f.delay, children: /* @__PURE__ */ jsxDEV("div", { className: "glass-card p-8 rounded-2xl h-full flex flex-col items-start group", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "w-16 h-16 rounded-xl bg-surface2 border border-gray-800 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg", children: f.icon }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 316,
        columnNumber: 33
      }),
      /* @__PURE__ */ jsxDEV("h3", { className: "text-xl font-heading font-bold text-white mb-3", children: f.title }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 319,
        columnNumber: 33
      }),
      /* @__PURE__ */ jsxDEV("p", { className: "text-gray-400 leading-relaxed text-sm", children: f.desc }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 320,
        columnNumber: 33
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 315,
      columnNumber: 29
    }) }, i, false, {
      fileName: "<stdin>",
      lineNumber: 314,
      columnNumber: 25
    })) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 312,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 304,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 303,
    columnNumber: 9
  });
};
const Tokenomics = () => {
  const data = [
    { label: "Presale", val: "40%", color: "bg-brand" },
    { label: "Liquidity (Locked)", val: "20%", color: "bg-slate-800" },
    { label: "Marketing", val: "15%", color: "bg-blue-500" },
    { label: "Ecosystem", val: "15%", color: "bg-indigo-500" },
    { label: "Team", val: "10%", color: "bg-slate-400" }
  ];
  return /* @__PURE__ */ jsxDEV("section", { id: "tokenomics", className: "py-24 bg-surface2/30 relative border-y border-white/5", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-6xl mx-auto px-4 sm:px-6 lg:px-8", children: /* @__PURE__ */ jsxDEV("div", { className: "grid lg:grid-cols-2 gap-16 items-center", children: [
    /* @__PURE__ */ jsxDEV(FadeIn, { direction: "right", children: /* @__PURE__ */ jsxDEV("div", { children: [
      /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl md:text-5xl font-heading font-bold mb-6", children: [
        "Token ",
        /* @__PURE__ */ jsxDEV("span", { className: "text-brand", children: "Economics" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 345,
          columnNumber: 100
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 345,
        columnNumber: 29
      }),
      /* @__PURE__ */ jsxDEV("p", { className: "text-gray-400 mb-8", children: "Carefully structured to ensure long-term viability, ecosystem growth, and fair distribution. Total supply fixed at 1,000,000,000 $XCHAT." }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 346,
        columnNumber: 29
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: data.map((item, i) => /* @__PURE__ */ jsxDEV("div", { className: "flex items-center justify-between p-4 rounded-xl bg-surface border border-gray-800 hover:border-gray-600 transition-colors", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-3", children: [
          /* @__PURE__ */ jsxDEV("div", { className: `w-4 h-4 rounded-full ${item.color}` }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 354,
            columnNumber: 45
          }),
          /* @__PURE__ */ jsxDEV("span", { className: "font-medium text-gray-200", children: item.label }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 355,
            columnNumber: 45
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 353,
          columnNumber: 41
        }),
        /* @__PURE__ */ jsxDEV("span", { className: "font-mono font-bold text-white", children: item.val }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 357,
          columnNumber: 41
        })
      ] }, i, true, {
        fileName: "<stdin>",
        lineNumber: 352,
        columnNumber: 37
      })) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 350,
        columnNumber: 29
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 344,
      columnNumber: 25
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 343,
      columnNumber: 21
    }),
    /* @__PURE__ */ jsxDEV(FadeIn, { direction: "left", delay: 0.2, children: /* @__PURE__ */ jsxDEV("div", { className: "flex justify-center relative", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "absolute inset-0 bg-brand/10 blur-[100px] rounded-full" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 367,
        columnNumber: 29
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "relative w-[300px] h-[300px] md:w-[400px] md:h-[400px] flex items-center justify-center", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "pie-chart w-full h-full absolute inset-0 animate-[spin_60s_linear_infinite]" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 371,
          columnNumber: 33
        }),
        /* @__PURE__ */ jsxDEV("div", { className: "absolute w-[60%] h-[60%] bg-surface rounded-full flex flex-col items-center justify-center border border-gray-800 z-10 shadow-inner", children: [
          /* @__PURE__ */ jsxDEV("span", { className: "text-xs text-gray-500 uppercase tracking-widest mb-1", children: "Total Supply" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 375,
            columnNumber: 37
          }),
          /* @__PURE__ */ jsxDEV("span", { className: "text-xl md:text-2xl font-bold font-mono text-white", children: "1 Billion" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 376,
            columnNumber: 37
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 374,
          columnNumber: 33
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 369,
        columnNumber: 29
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 365,
      columnNumber: 25
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 364,
      columnNumber: 21
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 342,
    columnNumber: 17
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 341,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 340,
    columnNumber: 9
  });
};
const Roadmap = () => {
  const milestones = [
    { q: "Q2 2026", title: "Beta App Launch & Presale", desc: "Initial protocol deployment on testnet. Closed beta access for early contributors. Public token presale." },
    { q: "Q3 2026", title: "X Money Payment Integration", desc: "Native integration with X's payment layer. Seamless P2P crypto transfers within chats. Mainnet launch." },
    { q: "Q4 2026", title: "Global Satellite Node Network", desc: "Partnership with Starlink to deploy protocol nodes in low earth orbit, ensuring 100% uptime globally." }
  ];
  return /* @__PURE__ */ jsxDEV("section", { id: "roadmap", className: "py-24 relative", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-4xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxDEV(FadeIn, { children: /* @__PURE__ */ jsxDEV("div", { className: "text-center mb-16", children: /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl md:text-5xl font-heading font-bold mb-4", children: [
      "Deployment ",
      /* @__PURE__ */ jsxDEV("span", { className: "text-gradient-brand", children: "Phases" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 399,
        columnNumber: 101
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 399,
      columnNumber: 25
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 398,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 397,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "relative pl-4 md:pl-0", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "hidden md:block timeline-line left-1/2 -translate-x-1/2" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 405,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "md:hidden timeline-line" }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 406,
        columnNumber: 21
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "space-y-12 md:space-y-24", children: milestones.map((m, i) => /* @__PURE__ */ jsxDEV(FadeIn, { delay: i * 0.1, direction: i % 2 === 0 ? "right" : "left", children: /* @__PURE__ */ jsxDEV("div", { className: `relative flex flex-col md:flex-row items-center ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`, children: [
        /* @__PURE__ */ jsxDEV("div", { className: "absolute left-[-16px] md:left-1/2 md:-translate-x-1/2 w-10 h-10 rounded-full bg-surface border-4 border-brand flex items-center justify-center z-10 shadow-[0_0_15px_rgba(0,240,255,0.4)]", children: /* @__PURE__ */ jsxDEV("div", { className: "w-2 h-2 bg-brand rounded-full" }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 415,
          columnNumber: 41
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 414,
          columnNumber: 37
        }),
        /* @__PURE__ */ jsxDEV("div", { className: `ml-8 md:ml-0 md:w-1/2 ${i % 2 === 0 ? "md:pl-12" : "md:pr-12"}`, children: /* @__PURE__ */ jsxDEV("div", { className: "glass-card p-6 md:p-8 rounded-2xl relative overflow-hidden group", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "absolute top-0 right-0 w-24 h-24 bg-brand/10 blur-[30px] rounded-bl-full transition-all group-hover:bg-brand/20" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 421,
            columnNumber: 45
          }),
          /* @__PURE__ */ jsxDEV("span", { className: "text-brand font-mono font-bold text-sm mb-2 block", children: m.q }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 422,
            columnNumber: 45
          }),
          /* @__PURE__ */ jsxDEV("h3", { className: "text-xl font-heading font-bold text-white mb-3", children: m.title }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 423,
            columnNumber: 45
          }),
          /* @__PURE__ */ jsxDEV("p", { className: "text-gray-400 text-sm leading-relaxed", children: m.desc }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 424,
            columnNumber: 45
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 420,
          columnNumber: 41
        }) }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 419,
          columnNumber: 37
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 411,
        columnNumber: 33
      }) }, i, false, {
        fileName: "<stdin>",
        lineNumber: 410,
        columnNumber: 29
      })) }, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 408,
        columnNumber: 21
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 403,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 396,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 395,
    columnNumber: 9
  });
};
const Partners = () => {
  const partners = ["X", "SpaceX", "Tesla", "Binance", "OKX", "Starlink", "Neuralink"];
  const displayPartners = [...partners, ...partners];
  return /* @__PURE__ */ jsxDEV("section", { className: "py-12 border-y border-white/5 bg-surface2/50 overflow-hidden", children: /* @__PURE__ */ jsxDEV("div", { className: "marquee-container", children: /* @__PURE__ */ jsxDEV("div", { className: "marquee-content flex items-center", children: displayPartners.map((p, i) => /* @__PURE__ */ jsxDEV("div", { className: "mx-12 md:mx-24 text-2xl md:text-4xl font-heading font-bold text-gray-700 hover:text-white transition-colors duration-300 uppercase tracking-widest select-none", children: p }, i, false, {
    fileName: "<stdin>",
    lineNumber: 447,
    columnNumber: 25
  })) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 445,
    columnNumber: 17
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 444,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 443,
    columnNumber: 9
  });
};
const FAQ = () => {
  const faqs = [
    { q: "How to buy XCHAT?", a: "During the presale, connect your Web3 wallet (MetaMask, Phantom, etc.) and swap ETH, SOL, or USDT for XCHAT via the widget on this page." },
    { q: "Is the protocol safe?", a: "Yes. XChat uses advanced Rust-based cryptography and is audited by top-tier security firms. The code will be open-sourced prior to mainnet." },
    { q: "When is the Airdrop?", a: "Active X Premium subscribers and early presale participants will be eligible for the Season 1 airdrop scheduled for Q3 2026." },
    { q: "Do I need a phone number?", a: "Absolutely not. XChat accounts are tied to public-private keypairs or existing X credentials, ensuring complete privacy." }
  ];
  const [openIndex, setOpenIndex] = useState(0);
  return /* @__PURE__ */ jsxDEV("section", { id: "faq", className: "py-24 relative", children: /* @__PURE__ */ jsxDEV("div", { className: "max-w-3xl mx-auto px-4 sm:px-6 lg:px-8", children: [
    /* @__PURE__ */ jsxDEV(FadeIn, { children: /* @__PURE__ */ jsxDEV("div", { className: "text-center mb-12", children: /* @__PURE__ */ jsxDEV("h2", { className: "text-3xl md:text-5xl font-heading font-bold mb-4", children: "F.A.Q." }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 472,
      columnNumber: 25
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 471,
      columnNumber: 21
    }) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 470,
      columnNumber: 17
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "space-y-4", children: faqs.map((faq, i) => /* @__PURE__ */ jsxDEV(FadeIn, { delay: i * 0.1, children: /* @__PURE__ */ jsxDEV(
      "div",
      {
        className: `border border-gray-800 rounded-xl overflow-hidden transition-colors duration-300 ${openIndex === i ? "bg-surface2/80 border-gray-600" : "bg-surface hover:bg-surface2/50"}`,
        children: [
          /* @__PURE__ */ jsxDEV(
            "button",
            {
              className: "w-full px-6 py-5 text-left flex justify-between items-center focus:outline-none",
              onClick: () => setOpenIndex(openIndex === i ? null : i),
              children: [
                /* @__PURE__ */ jsxDEV("span", { className: "font-semibold text-white pr-4", children: faq.q }, void 0, false, {
                  fileName: "<stdin>",
                  lineNumber: 486,
                  columnNumber: 37
                }),
                /* @__PURE__ */ jsxDEV(
                  ChevronDown,
                  {
                    className: `text-brand transition-transform duration-300 flex-shrink-0 ${openIndex === i ? "rotate-180" : ""}`,
                    size: 20
                  },
                  void 0,
                  false,
                  {
                    fileName: "<stdin>",
                    lineNumber: 487,
                    columnNumber: 37
                  }
                )
              ]
            },
            void 0,
            true,
            {
              fileName: "<stdin>",
              lineNumber: 482,
              columnNumber: 33
            }
          ),
          /* @__PURE__ */ jsxDEV(AnimatePresence, { children: openIndex === i && /* @__PURE__ */ jsxDEV(
            motion.div,
            {
              initial: { height: 0, opacity: 0 },
              animate: { height: "auto", opacity: 1 },
              exit: { height: 0, opacity: 0 },
              transition: { duration: 0.3 },
              className: "overflow-hidden",
              children: /* @__PURE__ */ jsxDEV("div", { className: "px-6 pb-5 text-gray-400 text-sm leading-relaxed", children: faq.a }, void 0, false, {
                fileName: "<stdin>",
                lineNumber: 501,
                columnNumber: 45
              })
            },
            void 0,
            false,
            {
              fileName: "<stdin>",
              lineNumber: 494,
              columnNumber: 41
            }
          ) }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 492,
            columnNumber: 33
          })
        ]
      },
      void 0,
      true,
      {
        fileName: "<stdin>",
        lineNumber: 479,
        columnNumber: 29
      }
    ) }, i, false, {
      fileName: "<stdin>",
      lineNumber: 478,
      columnNumber: 25
    })) }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 476,
      columnNumber: 17
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 469,
    columnNumber: 13
  }) }, void 0, false, {
    fileName: "<stdin>",
    lineNumber: 468,
    columnNumber: 9
  });
};
const Footer = () => {
  return /* @__PURE__ */ jsxDEV("footer", { className: "bg-[#05080f] pt-16 pb-8 border-t border-white/5 relative overflow-hidden", children: [
    /* @__PURE__ */ jsxDEV("div", { className: "absolute bottom-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-brand/5 blur-[100px] rounded-t-full pointer-events-none" }, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 519,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("div", { className: "max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10", children: [
      /* @__PURE__ */ jsxDEV("div", { className: "grid md:grid-cols-4 gap-12 mb-12", children: [
        /* @__PURE__ */ jsxDEV("div", { className: "md:col-span-2", children: [
          /* @__PURE__ */ jsxDEV("div", { className: "flex items-center gap-2 mb-6", children: [
            /* @__PURE__ */ jsxDEV("div", { className: "w-8 h-8 rounded bg-brand flex items-center justify-center text-black font-bold font-heading", children: "X" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 525,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("span", { className: "font-heading font-bold text-2xl tracking-wider text-white", children: "XCHAT" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 526,
              columnNumber: 29
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 524,
            columnNumber: 25
          }),
          /* @__PURE__ */ jsxDEV("p", { className: "text-gray-500 text-sm max-w-sm leading-relaxed mb-6", children: "Building the uncompromised communication layer for the decentralized future. Powered by innovation, driven by freedom." }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 528,
            columnNumber: 25
          }),
          /* @__PURE__ */ jsxDEV("div", { className: "flex gap-4", children: [
            /* @__PURE__ */ jsxDEV("a", { href: "#", className: "w-10 h-10 rounded-full bg-surface border border-gray-800 flex items-center justify-center text-gray-400 hover:text-brand hover:border-brand transition-all", children: /* @__PURE__ */ jsxDEV(Twitter, { size: 18 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 533,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 532,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("a", { href: "#", className: "w-10 h-10 rounded-full bg-surface border border-gray-800 flex items-center justify-center text-gray-400 hover:text-brand hover:border-brand transition-all", children: /* @__PURE__ */ jsxDEV(Send, { size: 18 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 536,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 535,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("a", { href: "#", className: "w-10 h-10 rounded-full bg-surface border border-gray-800 flex items-center justify-center text-gray-400 hover:text-brand hover:border-brand transition-all", children: /* @__PURE__ */ jsxDEV(MessagesSquare, { size: 18 }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 539,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 538,
              columnNumber: 29
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 531,
            columnNumber: 25
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 523,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h4", { className: "text-white font-semibold mb-4", children: "Protocol" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 545,
            columnNumber: 25
          }),
          /* @__PURE__ */ jsxDEV("ul", { className: "space-y-2 text-sm text-gray-500", children: [
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: "#", className: "hover:text-brand transition-colors", children: "Whitepaper" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 547,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 547,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: "#", className: "hover:text-brand transition-colors", children: "Documentation" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 548,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 548,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: "#", className: "hover:text-brand transition-colors", children: "GitHub" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 549,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 549,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: "#", className: "hover:text-brand transition-colors", children: "Security Audits" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 550,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 550,
              columnNumber: 29
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 546,
            columnNumber: 25
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 544,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("div", { children: [
          /* @__PURE__ */ jsxDEV("h4", { className: "text-white font-semibold mb-4", children: "Legal" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 555,
            columnNumber: 25
          }),
          /* @__PURE__ */ jsxDEV("ul", { className: "space-y-2 text-sm text-gray-500", children: [
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: "#", className: "hover:text-white transition-colors", children: "Terms of Service" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 557,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 557,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: "#", className: "hover:text-white transition-colors", children: "Privacy Policy" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 558,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 558,
              columnNumber: 29
            }),
            /* @__PURE__ */ jsxDEV("li", { children: /* @__PURE__ */ jsxDEV("a", { href: "#", className: "hover:text-white transition-colors", children: "Cookie Policy" }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 559,
              columnNumber: 33
            }) }, void 0, false, {
              fileName: "<stdin>",
              lineNumber: 559,
              columnNumber: 29
            })
          ] }, void 0, true, {
            fileName: "<stdin>",
            lineNumber: 556,
            columnNumber: 25
          })
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 554,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 522,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV("div", { className: "pt-8 border-t border-gray-800/50 flex flex-col md:flex-row justify-between items-center gap-4", children: [
        /* @__PURE__ */ jsxDEV("p", { className: "text-gray-600 text-xs text-center md:text-left max-w-2xl", children: [
          /* @__PURE__ */ jsxDEV("strong", { className: "text-gray-500", children: "Disclaimer:" }, void 0, false, {
            fileName: "<stdin>",
            lineNumber: 566,
            columnNumber: 25
          }),
          " Cryptocurrency investments are highly volatile. This website does not constitute financial advice. Participate in the presale at your own risk. XChat is not officially affiliated with X Corp unless explicitly announced."
        ] }, void 0, true, {
          fileName: "<stdin>",
          lineNumber: 565,
          columnNumber: 21
        }),
        /* @__PURE__ */ jsxDEV("p", { className: "text-gray-600 text-xs", children: "\xA9 2026 XChat Foundation." }, void 0, false, {
          fileName: "<stdin>",
          lineNumber: 568,
          columnNumber: 21
        })
      ] }, void 0, true, {
        fileName: "<stdin>",
        lineNumber: 564,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 521,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 518,
    columnNumber: 9
  });
};
const App = () => {
  return /* @__PURE__ */ jsxDEV("div", { className: "relative", children: [
    /* @__PURE__ */ jsxDEV(Navbar, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 580,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV("main", { children: [
      /* @__PURE__ */ jsxDEV(Hero, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 582,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(Partners, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 583,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(Presale, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 584,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(Features, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 585,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(Tokenomics, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 586,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(Roadmap, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 587,
        columnNumber: 17
      }),
      /* @__PURE__ */ jsxDEV(FAQ, {}, void 0, false, {
        fileName: "<stdin>",
        lineNumber: 588,
        columnNumber: 17
      })
    ] }, void 0, true, {
      fileName: "<stdin>",
      lineNumber: 581,
      columnNumber: 13
    }),
    /* @__PURE__ */ jsxDEV(Footer, {}, void 0, false, {
      fileName: "<stdin>",
      lineNumber: 590,
      columnNumber: 13
    })
  ] }, void 0, true, {
    fileName: "<stdin>",
    lineNumber: 579,
    columnNumber: 9
  });
};
const root = createRoot(document.getElementById("root"));
root.render(/* @__PURE__ */ jsxDEV(App, {}, void 0, false, {
  fileName: "<stdin>",
  lineNumber: 596,
  columnNumber: 13
}));
