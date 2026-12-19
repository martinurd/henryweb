'use client'
import React from 'react'

const examples = [
    {
        borrower: "Growth equity manager",
        size: "~$3m",
        collateral: "Management fees, GP commitments and carried interest",
        delay: 100,
    },
    {
        borrower: "Former senior partner at a large PE firm",
        size: "~$5m",
        collateral: "Carried interest and GP commitments",
        delay: 200,
    },
    {
        borrower: "Family office",
        size: "~$7m",
        collateral: "A diversified portfolio of private fund interests",
        delay: 300,
    },
    {
        borrower: "Secondaries manager",
        size: "~$0.6m",
        collateral: "Management fees and GP commitment, structured as a delayed-draw loan. Fully repaid.",
        delay: 400,
    },
];

export default function DealExamples() {
    return (
        <section id="deal-examples" className="w-full bg-[#EEECE3] relative font-cormorant-garamond">
            <div className="relative px-4 xl:px-0 py-16">
                <div className="container mx-auto">
                    <div data-aos="fade" data-aos-duration="200" data-aos-delay="10">
                        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-[700] text-black text-center mb-4 leading-tight">
                            Selected transactions
                        </h2>
                        <p className="text-[14px] sm:text-[16px] md:text-[18px] text-black text-center mb-12 leading-snug">
                            Borrower names are withheld.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
                        {examples.map((ex, index) => (
                            <div
                                key={index}
                                data-aos="fade"
                                data-aos-duration="200"
                                data-aos-delay={ex.delay}
                                className="bg-white/10 border border-gray-300 rounded-xl p-6 sm:p-8 hover:bg-white/20 transition-all duration-300 shadow-lg flex flex-col h-full"
                            >
                                <span className="text-[28px] sm:text-[32px] font-[700] text-[#013220] mb-2">
                                    {ex.size}
                                </span>
                                <h3 className="text-[18px] sm:text-[20px] md:text-[22px] font-[600] text-black mb-3 leading-tight">
                                    {ex.borrower}
                                </h3>
                                <p className="text-[15px] sm:text-[16px] md:text-[18px] text-black leading-snug flex-grow">
                                    {ex.collateral}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
