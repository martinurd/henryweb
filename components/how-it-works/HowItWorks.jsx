'use client'
import React from 'react'

const steps = [
    {
        title: "Share your position",
        text: "Send us your fund documents, capital account statements and valuation reports.",
    },
    {
        title: "We underwrite and propose terms",
        text: "We review the collateral and send a term sheet sized to it.",
    },
    {
        title: "Close and fund",
        text: "We sign the loan documents and wire the proceeds.",
    },
];

export default function HowItWorks() {
    return (
        <section id="how-it-works" className="relative font-cormorant-garamond bg-[#EEECE3]">
            <div className="py-8 px-4 xl:px-0">
                <div className="container mx-auto">
                    <div data-aos="fade" data-aos-duration="200" data-aos-delay="10">
                        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-[700] text-black text-center mb-10 leading-tight">
                            How it works
                        </h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
                        {steps.map((step, index) => (
                            <div
                                key={step.title}
                                data-aos="fade"
                                data-aos-duration="200"
                                data-aos-delay={index * 150}
                                className="bg-white/10 border border-gray-300 rounded-xl p-6 sm:p-8 shadow-lg flex flex-col h-full"
                            >
                                <span className="text-[36px] font-[700] text-[#013220] mb-2">{index + 1}</span>
                                <h3 className="text-[20px] sm:text-[22px] md:text-[24px] font-[600] text-black mb-3 leading-tight">
                                    {step.title}
                                </h3>
                                <p className="text-[16px] sm:text-[18px] text-black leading-snug">
                                    {step.text}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
