'use client'
import { ArrowRight, BriefcaseConveyorBelt, Calendar, Code, Hamburger, HamburgerIcon, HomeIcon, Mail, Menu, Newspaper, Phone, Sparkles, User, X, Zap } from "lucide-react";
import Image from "next/image";
import { Avatar } from 'antd';
import { TypeAnimation } from 'react-type-animation';
import { useEffect, useState } from "react";

export default function BharatAi() {
  return (
    <>
      <BG>
        <Topbar />
        <div className="cn max-w-6xl mx-auto overflow-hidden">
          <Navbar />
          <Hero />
        </div>
      </BG>
    </>
  );
}

function BG({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <div className="min-h-screen w-full bg-[#f8fafc] relative">
      {/* Top Fade Grid Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `
        linear-gradient(to right, #e2e8f0 1px, transparent 1px),
        linear-gradient(to bottom, #e2e8f0 1px, transparent 1px)
      `,
          backgroundSize: "20px 30px",
        }}
      />
      <div className="relative z-10">
        {children}
      </div>
    </div>
  )
}

function Topbar() {
  return (
    <div className="bg-yellow-500 text-black w-full flex items-center justify-center mx-auto gap-6 py-1 ">
      <Image
        src={'/bharatai/blo.jpeg'}
        height={40}
        className="rounded-full overflow-hidden"
        width={40}
        alt="bharatai logo"
      />
      <Phone
        className="size-6"
      />
      +91 6202018140
    </div>
  )
}

function Navbar() {
  const [showMenu, setShowMenu] = useState(false)
  useEffect(() => {
    document.body.style.overflow = showMenu ? "hidden" : "auto";
  }, [showMenu]);

  const navLinks = [
    { name: "Home", icon: <HomeIcon />, to: '' },
    { name: "Blogs", icon: <Newspaper />, to: '' },
    { name: "About", icon: <User />, to: '' },
    { name: "Services", icon: <BriefcaseConveyorBelt />, to: '' },
    { name: "Technologies", icon: <Code />, to: '' },
    { name: "Contact", icon: <Mail />, to: '' }
  ]

  return (
    <>
      {/* visible in mobile screen  */}
      <div className="flex text-black md:hidden items-center justify-between">
        <div className="">
          <Image
            src={'/bharatai/blo.jpeg'}
            height={140}
            width={140}
            alt="bharatai logo"
          />
        </div>
        <div >
          {showMenu ?
            <X onClick={() => setShowMenu(false)} /> :
            <Menu onClick={() => setShowMenu(true)} />
          }

        </div>
        <div
          className={`fixed top-24 right-0 bg-white h-[calc(100vh-6rem)] w-full
                  transform transition-transform duration-300 ease-in-out
    ${showMenu ? "translate-x-0" : "translate-x-full"}`}>
          <ul className="">
            {navLinks.map((link) => (
              <li className="mt-4 flex items-center hover:-translate-y-2 ease-in-out hover:text-blue-600 gap-4" key={link.name}>
                <span>{link.icon}</span>
                <a href="">{link.name}</a>
              </li>
            ))}
          </ul>
        </div>

      </div>
      {/* visible in bigger screen */}
      <div className="hidden text-black md:flex items-center justify-between ">
        <div className="">
          <Image
            src={'/bharatai/blo.jpeg'}
            height={140}
            width={140}
            alt="bharatai logo"
          />
        </div>
        <div className="flex-1">
          <ul className="flex items-center justify-center gap-8">
            {navLinks.map((link) => (
              <li className="flex items-center hover:-translate-y-2 ease-in-out hover:text-blue-600 justify-center" key={link.name}>
                <span>{link.icon}</span>
                <a href="">{link.name}</a>
              </li>
            ))}
            <li className="flex items-center justify-center bg-blue-700 text-white py-2 px-4 rounded-md">
              <span> <Calendar /></span>
              <a href="">
                Schedule a Call
              </a></li>
          </ul>
        </div>

      </div>
    </>
  )
}
function Hero() {
  return (
    <div className="text-black">
      <Badge />
      <div className="md:flex flex-row-reverse items-center justify-center gap-4">
        <div className="right flex-1 ">
          <Image
            src={'/bharatai/computer.png'}
            height={600}
            width={600}
            alt="bharatai logo"
          />
        </div>
        <div className="left flex-1">
          <h1 className="font-bold text-4xl mt-8 leading-16 ">
            We Transform IDEAS INTO <br />
            <TypeAnimation
              sequence={[
                'POWERFUL WEBSITE', 2000,
                'MOBILE APPLICATIONS', 2000,
                'SCALABLE PERFORMANCE', 2000,
                'DIGITAL EXPERIENCE', 2000,
                'INVOICE SOLUTION', 2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              className="bg-yellow-500"
            />
          </h1>
          <p className="leading-7 my-4">
            Empowering businesses with cutting-edge technology solutions. From mobile apps to enterprise platforms, we deliver excellence that drives growth and innovation.
          </p>
          <div className="flex items-center gap-5">
            <button className="flex items-center justify-center bg-blue-700 text-white py-2 px-4 rounded-md">Start Your Project <ArrowRight /> </button>
            <button className="flex items-center justify-center border-blue-700 border-2 text-black py-2 px-4 rounded-md"><Zap className="text-blue-700" /> View portfolio </button>
          </div>
          <div className="flex items-center ">

            <div className="my-8">
              <Avatar.Group>
                <Avatar src="./bharatai/avatar.svg" />
                <Avatar src="./bharatai/avatar1.svg" />
                <Avatar src="./bharatai/avatar2.svg" />
                <Avatar src="./bharatai/avatar3.svg" />
                <Avatar src="./bharatai/avatar4.svg" />
              </Avatar.Group>
            </div>

            <div>
              <h4 className="font-semibold text-sm">
                Trusted by 500+ clients
              </h4>
              <span className="text-gray-600 text-xs">Join successful businesses worldwide</span>
            </div>
          </div>
          <MarqueeIcons />
        </div>

      </div>
    </div>
  )
}
function MarqueeIcons() {
  const imgsIcons = [
    { name: "Android", src: "/icons/Android.svg" },
    { name: "Angular", src: "/icons/Angular.svg" },
    { name: "Appwrite", src: "/icons/Appwrite.svg" },
    { name: "Azure-SQL", src: "/icons/Azure-sql.svg" },
    { name: "Bun", src: "/icons/Bun.svg" },
    { name: "C", src: "/icons/C.svg" },
    { name: "Dart", src: "/icons/Dart.svg" },
    { name: "Docker", src: "/icons/Docker.svg" },
    { name: "JavaScript", src: "/icons/JavaScript.svg" },
    { name: "Jenkins", src: "/icons/Jenkins.svg" }
  ];

  return (
    <div className="flex items-center gap-4">
      {imgsIcons.map(icons => (
        <Image key={icons.name} className="border-2 border-gray-200 p-1 rounded-xl" src={icons.src} alt={icons.name} width={40} height={40} />
      ))}
    </div>
  )
}
function Badge() {
  return (
    <div className="w-full text-center">
      <div className="inline-flex items-center gap-2 rounded-full border-2 border-dashed border-blue-500 px-4 py-2 text-gray-900 bg-[#FEFCE8]">
        <span className="">
          <Sparkles className="size-4" />
        </span>
        <span className="text-xs font-semibold tracking-widest ">
          PREMIUM SOFTWARE SOLUTIONS
        </span>
      </div>
    </div>
  )
}