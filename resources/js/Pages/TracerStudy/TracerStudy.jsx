import { Head, router, usePage } from "@inertiajs/react";
import React, { useState } from "react";
import { AlertCircle } from "react-feather";
import InfoCard from "../../Components/TracerStudy/InfoCard";
import StepItem from "../../Components/TracerStudy/StepItem";
import BenefitItem from "../../Components/TracerStudy/BenefitItem";
import ProfessionCard from "../../Components/TracerStudy/ProfessionCard";
import {
    benefits,
    impactCards,
    professionsData,
    roadmapSteps,
} from "../../dummy/tracerStudy";

const TracerStudy = () => {
    const { props } = usePage();
    const user = props.auth?.user;

    const [professions, setProfessions] = useState(
        [...professionsData].sort(() => 0.5 - Math.random())
    );

    const handleShuffle = () => {
        setProfessions([...professionsData].sort(() => 0.5 - Math.random()));
    };

    const handleClick = () => {
        if (user) {
            router.visit("/tracerstudy/form");
        } else {
            router.visit(`/login?redirect=/tracerstudy/form`);
        }
    };

    return (
        <>
            <Head title="Tracer Study" />
            <section className="mx-auto max-w-container px-4 py-8 md:py-12">
                {/* Hero Section */}
                <div className="bg-gray-100 rounded-xl p-6 md:p-10 shadow-md">
                    <div className="flex flex-col-reverse md:flex-row items-center md:items-start gap-8">
                        <div className="md:w-1/2 space-y-4">
                            <h1 className="text-2xl md:text-3xl lg:text-4xl font-normal text-gray-800 md:leading-[50px]">
                                Sapa{" "}
                                <span className="font-semibold text-blue-700">
                                    tracer study
                                </span>
                                , langkah mudah untuk melacak jejak alumni
                            </h1>
                            <p className="text-sm md:text-base text-gray-700">
                                Sebuah alat bantu untuk memantau perjalanan
                                karier alumni dan dampaknya setelah lulus,
                                membantu kampus meningkatkan kualitas
                                pendidikan.
                            </p>
                            <button
                                className="inline-block bg-blue-600 text-white text-sm md:text-base font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition duration-300 cursor-pointer"
                                onClick={handleClick}
                            >
                                Isi Survey
                            </button>
                            <div className="space-y-2 pt-3 text-sm text-gray-600">
                                <div className="flex items-start gap-2">
                                    <AlertCircle className="mt-0.5 w-5 h-5 text-blue-600" />
                                    <p>
                                        Gratis & aman. Data kamu dijaga
                                        privasinya.
                                    </p>
                                </div>
                                <div className="flex items-start gap-2">
                                    <AlertCircle className="mt-0.5 w-5 h-5 text-blue-600" />
                                    <p>
                                        Dengan lanjut, kamu menyetujui syarat &
                                        kebijakan privasi kami.
                                    </p>
                                </div>
                            </div>
                        </div>
                        <div className="md:w-1/2">
                            <img
                                src="/assets/images/banner/graduate.png"
                                alt="banner"
                                className="w-full h-auto object-contain"
                            />
                        </div>
                    </div>
                </div>

                {/* Impact Section */}
                <div className="my-20">
                    <h2 className="text-center font-semibold text-xl md:text-2xl mb-10">
                        Rasakan dampak nyata dari Tracer Study untuk kampusmu
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                        {impactCards.map((item, i) => (
                            <InfoCard key={i} {...item} />
                        ))}
                    </div>
                </div>

                <div className="w-full p-[1px] bg-gray-100 rounded-full"></div>

                {/* Roadmap */}
                <div className="my-20 flex flex-col-reverse md:flex-row items-center gap-10">
                    <div className="w-full md:w-1/2">
                        <img
                            src="assets/images/banner/roadmap.png"
                            alt="roadmap"
                            className="w-full"
                        />
                    </div>
                    <div className="w-full md:w-1/2">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                            Roadmap Pengisian Tracer Study
                        </h2>
                        <p className="text-sm text-gray-600 mb-6">
                            Proses pengisian Tracer Study dirancang untuk
                            memastikan bahwa data alumni dapat dikumpulkan
                            secara akurat dan efisien.
                        </p>
                        <ul className="space-y-6">
                            {roadmapSteps.map((item, i) => (
                                <StepItem key={i} {...item} />
                            ))}
                        </ul>
                        <div className="mt-6 flex gap-4">
                            <button className="bg-gray-200 text-sm font-semibold px-6 py-2 rounded-lg hover:bg-gray-300 transition cursor-pointer">
                                Pelajari Lebih Lanjut
                            </button>
                            <button
                                onClick={handleClick}
                                className="bg-blue-600 text-white text-sm font-semibold px-6 py-2 rounded-lg hover:bg-blue-700 transition cursor-pointer"
                            >
                                Mulai Isi Survey
                            </button>
                        </div>
                    </div>
                </div>

                <div className="w-full p-[1px] bg-gray-100 rounded-full"></div>

                {/* Benefits Section */}
                <div className="my-20 flex flex-col md:flex-row items-center gap-10">
                    <div className="w-full md:w-1/2">
                        <h2 className="text-2xl md:text-3xl font-semibold mb-4">
                            Manfaat Tracer Study
                        </h2>
                        <p className="text-sm text-gray-600 mb-6">
                            Tracer Study membantu menjembatani dunia pendidikan
                            dengan dunia industri melalui data alumni, serta
                            mengidentifikasi kecocokan bidang kerja lintas
                            disiplin.
                        </p>
                        <ul className="space-y-6">
                            {benefits.map((item, i) => (
                                <BenefitItem key={i} {...item} />
                            ))}
                        </ul>
                    </div>
                    <div className="w-full md:w-1/2">
                        <img
                            src="assets/images/banner/grads.png"
                            alt="manfaat"
                            className="w-full"
                        />
                    </div>
                </div>

                <div className="w-full p-[1px] bg-gray-100 rounded-full"></div>

                {/* Professions Section */}
                <div className="py-16 text-center">
                    <h2 className="text-3xl sm:text-4xl font-bold mb-4">
                        Telusuri Karier Alumni & Dampak Pendidikan
                    </h2>
                    <p className="max-w-2xl mx-auto text-lg text-gray-600 mb-10">
                        Tracer Study bertujuan mengukur transisi lulusan dari
                        pendidikan tinggi ke dunia kerja, mengevaluasi proses
                        pembelajaran, serta menilai kontribusi pendidikan
                        terhadap kompetensi yang diperoleh.
                    </p>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-6 max-w-6xl mx-auto">
                        {professions.map((item, i) => (
                            <ProfessionCard key={i} {...item} />
                        ))}
                    </div>
                    <button
                        className="mt-10 bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-full cursor-pointer"
                        onClick={handleShuffle}
                    >
                        Click Me!
                    </button>
                </div>
            </section>
        </>
    );
};

export default TracerStudy;
