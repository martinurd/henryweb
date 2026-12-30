'use client'
import Link from 'next/link';
import React from 'react'

const points = [
    {
        title: "Introduce your client",
        text: "Tell us what your client needs and which private fund positions they hold, whether directly or through a feeder or evergreen fund.",
    },
    {
        title: "We underwrite and propose terms",
        text: "We review the positions, send a term sheet and work with you and your client through closing.",
    },
    {
        title: "Your client keeps the investment",
        text: "Your client borrows against the positions instead of selling them, so they stay in the portfolio you manage.",
    },
];

export default function ForAdvisors() {
    return (
        <section id="for-advisors" className="relative font-cormorant-garamond bg-[#EEECE3]">
            <div className="py-8 px-4 xl:px-0">
                <div className="container mx-auto">
                    <div data-aos="fade" data-aos-duration="200" data-aos-delay="10">
                        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-[700] text-black text-center mb-4 leading-tight">
                            For advisors
                        </h2>
                        <p className="text-[16px] sm:text-[18px] md:text-[20px] text-black text-center mb-10 max-w-3xl mx-auto">
                            We work with RIAs, wealth platforms, family offices and private banks whose clients hold illiquid private fund interests and need liquidity.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 max-w-6xl mx-auto">
                        {points.map((point, index) => (
                            <div
                                key={point.title}
                                data-aos="fade"
                                data-aos-duration="200"
                                data-aos-delay={index * 150}
                                className="bg-white/10 border border-gray-300 rounded-xl p-6 sm:p-8 shadow-lg flex flex-col h-full"
                            >
                                <h3 className="text-[20px] sm:text-[22px] md:text-[24px] font-[600] text-black mb-3 leading-tight">
                                    {point.title}
                                </h3>
                                <p className="text-[16px] sm:text-[18px] text-black leading-snug">
                                    {point.text}
                                </p>
                            </div>
                        ))}
                    </div>

                    <div
                        className="max-w-3xl mx-auto text-center mt-10"
                        data-aos="fade"
                        data-aos-duration="200"
                        data-aos-delay="10"
                    >
                        <p className="text-[16px] sm:text-[18px] md:text-[20px] text-black mb-6">
                            To start, we need a recent statement for each position and the fund documents.
                        </p>
                        <Link
                            href="/contact-us"
                            className="inline-block px-6 py-3 bg-[#013220] text-white text-[16px] sm:text-[18px] rounded-lg hover:bg-[#024c30] transition-all duration-300"
                        >
                            Talk to us about a client
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    )
}
