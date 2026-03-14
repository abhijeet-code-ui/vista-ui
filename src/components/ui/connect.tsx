"use client";

import * as React from "react";
import { useAnimate } from "framer-motion";
import { Mail, MessageCircle, Globe, Smartphone, MousePointer2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { HighlighterItem, HighlightGroup, Particles } from "@/components/ui/highlighter";

export function Connect() {
  const [scope, animate] = useAnimate();

  React.useEffect(() => {
    animate(
      [
        ["#pointer", { left: 200, top: 60 }, { duration: 0 }],
        ["#javascript", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 50, top: 102 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#javascript", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#react-js", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 224, top: 170 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#react-js", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#typescript", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 88, top: 198 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#typescript", { opacity: 0.4 }, { at: "-0.3", duration: 0.1 }],
        ["#next-js", { opacity: 1 }, { duration: 0.3 }],
        [
          "#pointer",
          { left: 200, top: 60 },
          { at: "+0.5", duration: 0.5, ease: "easeInOut" },
        ],
        ["#next-js", { opacity: 0.5 }, { at: "-0.3", duration: 0.1 }],
      ],
      {
        repeat: Number.POSITIVE_INFINITY,
      },
    );
  }, [animate]);

  return (
    <section className="relative mx-auto mb-20 mt-6 max-w-5xl px-4">
      <HighlightGroup className="group h-full">
        <div
          className="group/item h-full md:col-span-6 lg:col-span-12"
          data-aos="fade-down"
        >
          <HighlighterItem className="rounded-3xl p-px">
            <div className="relative z-20 h-full overflow-hidden rounded-3xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-black">
              <Particles
                className="absolute inset-0 -z-10 opacity-10 transition-opacity duration-1000 ease-in-out group-hover/item:opacity-100"
                quantity={200}
                color={"#555555"}
                vy={-0.2}
              />
              <div className="flex justify-center">
                <div className="flex h-full flex-col justify-center gap-10 p-4 md:h-[400px] md:flex-row items-center">
                  <div
                    className="relative mx-auto h-[270px] w-[300px] md:h-[270px] md:w-[300px]"
                    ref={scope}
                  >
                    <div className="absolute left-1/2 top-1/2 h-8 w-8 -translate-x-1/2 -translate-y-1/2 bg-primary/20 rounded-full flex items-center justify-center">
                       <Globe className="h-5 w-5 text-primary" />
                    </div>
                    
                    <div
                      id="next-js"
                      className="absolute bottom-12 left-14 rounded-3xl border border-slate-400 bg-slate-200 px-3 py-1.5 text-xs opacity-50 dark:border-slate-600 dark:bg-slate-800 flex items-center gap-2"
                    >
                      <Globe className="h-3 w-3" /> UI-UX
                    </div>
                    <div
                      id="react-js"
                      className="absolute left-2 top-20 rounded-3xl border border-slate-400 bg-slate-200 px-3 py-1.5 text-xs opacity-50 dark:border-slate-600 dark:bg-slate-800 flex items-center gap-2"
                    >
                      <Smartphone className="h-3 w-3" /> App Design
                    </div>
                    <div
                      id="typescript"
                      className="absolute bottom-20 right-1 rounded-3xl border border-slate-400 bg-slate-200 px-3 py-1.5 text-xs opacity-50 dark:border-slate-600 dark:bg-slate-800 flex items-center gap-2"
                    >
                      <Globe className="h-3 w-3" /> Web App
                    </div>
                    <div
                      id="javascript"
                      className="absolute right-12 top-10 rounded-3xl border border-slate-400 bg-slate-200 px-3 py-1.5 text-xs opacity-50 dark:border-slate-600 dark:bg-slate-800 flex items-center gap-2"
                    >
                      <MessageCircle className="h-3 w-3" /> Branding
                    </div>

                    <div id="pointer" className="absolute z-30">
                      <MousePointer2 className="h-5 w-5 text-red-500 fill-red-500 stroke-white" />
                      <span className="bg-red-500 relative -top-6 left-5 rounded-3xl px-2 py-1 text-[10px] text-white font-bold">
                        Ali
                      </span>
                    </div>
                  </div>

                  <div className="flex h-full flex-col justify-center p-2 md:w-[400px]">
                    <div className="flex flex-col items-start">
                      <h3 className="pb-4 font-bold">
                        <span className="text-2xl md:text-4xl text-foreground">
                          Any questions about Design?
                        </span>
                      </h3>
                    </div>
                    <p className="mb-6 text-slate-400">
                      Feel free to reach out to me! Whether it's UI/UX, branding, or web applications, I'm here to help you build something amazing.
                    </p>
                    <div className="flex flex-wrap gap-2">
                       <Button size="lg" className="rounded-full">Book a call</Button>
                       <Button variant="outline" size="icon" className="rounded-full">
                          <Mail className="h-5 w-5" />
                       </Button>
                       <Button variant="outline" size="icon" className="rounded-full">
                          <MessageCircle className="h-5 w-5" />
                       </Button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </HighlighterItem>
        </div>
      </HighlightGroup>
    </section>
  );
}
