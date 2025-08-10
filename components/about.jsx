import { assets, infoList, toolsData } from "@/assets/assets";
import { motion } from "motion/react";
import Image from "next/image";

const About = () => {
	return (
		<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1 }} id="about" className="2-full px-[12%] py-10 scroll-mt-20">
			<motion.h4 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.3 }} className="text-center mb-2 text-lg font-ovo">
				Introduction
			</motion.h4>
			<motion.h2 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 0.5 }} className="text-center text-5xl font-ovo">
				About me
			</motion.h2>
			<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }} className="flex w-full flex-col lg:flex-row items-center gap-20 py-20">
				<motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ duration: 0.6 }} className="w-64 sm:w-80 rounded-3xl max-w-none">
					<Image src={assets.user_image} alt="profile image" className="w-full rounded-3xl" />
				</motion.div>
				<motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.8 }} className="flex-1">
					<p className="mb-10 max-2-2xl font-ovo">
						I am an experienced Fullstack Developer with over 3 years of professional expertise in the field.
						Throughout my career, I have had the privilege of collaborating with prestigious organziations, contributing to tehir success and growth.
					</p>
					<motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 1 }} className="grid grid-cols-1 sm:grid-cols-3 gap-6 max-w-2xl">
						{infoList.map(({ icon, iconDark, title, description }, index) => (
							<motion.li whileHover={{ scale: 1.05 }} key={index} className="border-[0.5px] border-gray-400 rounded-xl p-6 cursor-pointer hover:bg-gray-100 hover:-translate-y-1 transition-all duration-500 hover:shadow-[4px_4px_0_#000]">
								<Image src={icon} alt={title} className="w-7 mt-3" />
								<h3 className="my-4 font-semibold text-gray-700">{title}</h3>
								<p className="text-gray-600 text-sm">{description}</p>
							</motion.li>
						))}
					</motion.ul>
					<motion.h4 initial={{ y: 20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, delay: 1.3 }} className="my-6 text-gray-700 font-ovo">Tools I use</motion.h4>
					<motion.ul initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 1.5 }} className="flex items-center gap-3 sm:gap-5">
						{toolsData.map(({ icon, title }, index) => (
							<motion.li whileHover={{ scale: 1.05 }} key={index} className="flex items-center justify-center w-12 sm:w-14 aspect-square border border-gray-400 rounded-lg hover:-translate-y-1 duration-500">
								<Image src={icon} alt="tool" title={title} className="w-5 sm:w-7" />
							</motion.li>
						))}
					</motion.ul>
				</motion.div>
			</motion.div>
		</motion.div>
	);
};

export default About;