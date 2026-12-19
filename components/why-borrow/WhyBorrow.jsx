'use client'
import React from 'react'

const rows = [
    {
        topic: "Price",
        sell: "Secondary buyers usually pay a discount to NAV",
        borrow: "You keep the full value of the position",
    },
    {
        topic: "Upside",
        sell: "Future gains go to the buyer",
        borrow: "You keep your ownership and future gains",
    },
    {
        topic: "Control",
        sell: "A new owner takes your place in the fund",
        borrow: "No change to your control rights",
    },
    {
        topic: "Repayment",
        sell: "Nothing to repay, but the asset is gone",
        borrow: "Repaid from distributions and fees as they come in",
    },
];

export default function WhyBorrow() {
    return (
        <section id="why-borrow" className="relative font-cormorant-garamond bg-[#EEECE3]">
            <div className="py-8 px-4 xl:px-0">
                <div className="container mx-auto">
                    <div data-aos="fade" data-aos-duration="200" data-aos-delay="10">
                        <h2 className="text-[24px] sm:text-[28px] md:text-[32px] lg:text-[36px] font-[700] text-black text-center mb-4 leading-tight">
                            Why borrow instead of sell
                        </h2>
                        <p className="text-[16px] sm:text-[18px] md:text-[20px] text-black text-center mb-10 max-w-3xl mx-auto">
                            A loan turns part of an illiquid position into cash today while you keep the asset.
                        </p>
                    </div>

                    <div
                        className="max-w-5xl mx-auto bg-white/10 border border-gray-300 rounded-xl shadow-lg overflow-hidden"
                        data-aos="fade"
                        data-aos-duration="200"
                        data-aos-delay="10"
                    >
                        <div className="grid grid-cols-3 bg-[#2F4C44] text-white text-[16px] sm:text-[18px] md:text-[20px] font-[700]">
                            <div className="p-4"></div>
                            <div className="p-4">Selling a stake</div>
                            <div className="p-4">Borrowing with Henry</div>
                        </div>
                        {rows.map((row) => (
                            <div key={row.topic} className="grid grid-cols-3 border-t border-gray-300 text-black text-[14px] sm:text-[16px] md:text-[18px]">
                                <div className="p-4 font-[700]">{row.topic}</div>
                                <div className="p-4 font-[500]">{row.sell}</div>
                                <div className="p-4 font-[600]">{row.borrow}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
