'use client'
import React from 'react'
import martin from '../../public/about/martin.png'
import austin from '../../public/about/austin.png'
import Image from 'next/image'
import Link from 'next/link'

const team = [
    {
        name: 'Martin Urdapilleta',
        title: 'Co-Founder',
        email: 'martin@henrycap.com',
        linkedin: 'https://www.linkedin.com/in/martin-urdapilleta',
        photo: martin,
    },
    {
        name: 'Austin Brady',
        title: 'Co-Founder',
        email: 'austin@henrycap.com',
        linkedin: 'https://www.linkedin.com/in/austin-brady',
        photo: austin,
    },
    {
        name: 'Joey Tuck',
        title: 'General Counsel',
        email: 'joey@henrycap.com',
        initials: 'JT',
    },
    {
        name: 'Sebastian Lutz',
        title: 'Managing Director',
        email: 'sebastian@henrycap.com',
        initials: 'SL',
    },
    {
        name: 'Anne Jori Novo',
        title: 'Director',
        initials: 'AN',
    },
];

export default function AboutSection() {
    return (
        <section id="about" className="pt-16 pb-16 px-4 md:px-8 bg-[#2F4C44] font-cormorant-garamond">
            <div className="container mx-auto">
                <div
                    data-aos="fade"
                    data-aos-duration="100"
                    data-aos-delay="10"
                >
                    <h2 className="text-[34px] font-[700] text-white mt-0 mb-3 text-center">
                        About Us
                    </h2>
                </div>

                <div
                    className="bg-white/10 rounded-lg p-6 mb-16 max-w-4xl mx-auto shadow-lg font-[600]"
                    data-aos="fade"
                    data-aos-duration="100"
                    data-aos-delay="10"
                >
                    <p className="text-lg leading-relaxed mb-8 text-white font-[600]">
                        Henry Capital is a pure play liquidity provider for PE professionals and investors. Our goal is to be a strategic partner with our clients by reducing the liquidity mismatch that managers and investors experience as they grow their firms and portfolios. Accordingly, we are backed by permanent capital to provide liquidity from our balance sheet regardless of the fundraising market.
                    </p>
                    <p className="text-[18px] text-white/90 leading-relaxed">
                        Having experienced this illiquidity ourselves, we understand the pain points and can find creative ways to help you achieve your goals. The loans have the option to accrue the interest until there are underlying distributions. We draw from asset-backed lending and hybrid practices to best tailor our products.
                    </p>
                </div>

                <div
                    data-aos="fade"
                    data-aos-duration="100"
                    data-aos-delay="10"
                    className="text-center mb-10"
                >
                    <h3 id="leadership-team" className="text-[30px] font-[700] text-white mb-3">
                        Leadership Team
                    </h3>
                    <p className="text-[18px] text-white/90">
                        We have $125m of credit across two warehouse facilities.
                    </p>
                </div>

                <div
                    className="flex flex-wrap justify-center gap-10 lg:gap-16 mb-8"
                    data-aos="fade"
                    data-aos-duration="100"
                    data-aos-delay="10"
                >
                    {team.map((person) => (
                        <div key={person.name} className="bg-white/10 group hover:bg-white/20 p-4 rounded-lg transition-all duration-300 w-full max-w-[20rem]">
                            {person.photo ? (
                                <Image src={person.photo}
                                    width={500}
                                    height={500}
                                    alt={person.name}
                                    className='w-72 h-auto rounded-2xl' />
                            ) : (
                                <div
                                    aria-hidden="true"
                                    className="w-72 aspect-square rounded-2xl bg-white/15 flex items-center justify-center text-white text-[64px] font-[600]"
                                >
                                    {person.initials}
                                </div>
                            )}

                            {person.linkedin ? (
                                <Link href={person.linkedin} target='_blank'>
                                    <h3 className="text-[20px] text-white mt-2 font-[600] transform duration-300 group-hover:text-blue-400">
                                        {person.name}
                                    </h3>
                                </Link>
                            ) : (
                                <h3 className="text-[20px] text-white mt-2 font-[600]">
                                    {person.name}
                                </h3>
                            )}
                            <p className="text-[16px] text-white/80 mb-2">{person.title}</p>
                            {person.email && (
                                <a
                                    href={`mailto:${person.email}`}
                                    className="text-[16px] text-white "
                                >
                                    {person.email}
                                </a>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
