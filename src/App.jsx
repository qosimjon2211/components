import React, { useState } from "react";
import { Search, ShoppingBag, User } from "lucide-react";
import link from "./assets/link.svg";
import search from "./assets/search.svg";
import savat from "./assets/savat.svg";
import man from "./assets/man.svg";
import kalonka from "./assets/kalonka.svg";
import sunshine from "./assets/sunshine.svg";
import purse from "./assets/purse.svg";
import auto from "./assets/auto.svg";
import hande from "./assets/hande.svg";
import always from "./assets/always.svg";
import naushnik from "./assets/naushnik.svg";
import gradient from "./assets/gradient.svg";
import gril from "./assets/gril.svg";
import check from "./assets/galoch.svg";
import mouse from "./assets/mouse.svg";
import sava from "./assets/sava.svg";
import pusk from "./assets/pusk.svg";
import like from "./assets/like.svg";
import rept from "./assets/rept.svg";
import speak from "./assets/speak.svg";
import keyboard from "./assets/keyboard.svg";
import turbin from "./assets/turbin.svg";
import ipad from "./assets/ipad.svg";
import dron from "./assets/dron.svg";
import makaron from "./assets/makaron.svg";
import mac from "./assets/mac.svg";
import iphone from "./assets/iphone.svg";
import naun from "./assets/naun.svg";
import r from "./assets/r.svg"

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faStar } from "@fortawesome/free-solid-svg-icons";

const App = () => {
  const [showVideo, setShowVideo] = useState(false);

  return (
    <div className="bg-white min-h-screen">
      <header>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">
          <div className="flex items-center justify-between">
            <img src={link} alt="link-logo.image" />

            <div className="flex items-center justify-center gap-4 text-black font-semibold">
              <a href="#">
                <select name="HOME">
                  <option value="HOME">HOME</option>
                </select>
              </a>
              <a href="#">
                <select name="ABOUT">
                  <option value="ABOUT">ABOUT</option>
                </select>
              </a>
              <a href="#">
                <select name="PRODUCT">
                  <option value="PRODUCT">PRODUCT</option>
                </select>
              </a>
              <a href="#">
                <select name="BLOG">
                  <option value="BLOG">BLOG</option>
                </select>
              </a>
              <a href="#">
                <select name="SHOP">
                  <option value="SHOP">SHOP</option>
                </select>
              </a>
              <a href="#">
                <select name="CONTACT">
                  <option value="CONTACT">CONTACT US</option>
                </select>
              </a>
            </div>

            <div className="flex gap-4">
              <a href="#">
                <img src={search} alt="src-logo-image" />
              </a>
              <a href="#">
                <img src={savat} alt="savat-logo-image" />
              </a>
              <a href="#">
                <img src={man} alt="man-image" />
              </a>
            </div>
          </div>
        </div>
      </header>

      <main className="mt-[60px]">
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-between gap-10 ">
            <div className="flex flex-col max-w-xl">
              <p className="text-red-600 font-medium">FAVORITE BRANDS</p>

              <h3 className="text-5xl font-bold text-black mt-2 mb-6 leading-tight">
                <span className="text-[#2B78C4]">An exciting place </span>
                <br />
                for the whole family <br /> to shop.
              </h3>

              <p className="font-medium text-[#030D15] mb-9">
                The standard chunk of Lorem Ipsum used since the 1500s is <br />
                reproduced below for those interested.
              </p>

              <div className="flex items-center gap-[31px]">
                <button className="bg-blue-600 hover:bg-blue-700 active:bg-blue-900 text-white py-4 px-8 rounded-lg transition-colors duration-300 active:scale-105">
                  SHOP NOW
                </button>

                <div className="flex gap-[18px] items-center justify-center">
                  <p className="text-[20px] font-semibold text-black">
                    $ 249.99
                  </p>
                  <p className="text-[16px] text-gray-500 line-through">
                    $559.99
                  </p>
                </div>
              </div>
            </div>

            {/* ai dan qildim */}
            <div className="relative flex justify-center items-center">
              <img
                src={kalonka}
                alt="Kalonka"
                onClick={() => setShowVideo(!showVideo)}
                className="max-w-full h-auto cursor-pointer hover:scale-105 transition-transform z-10"
              />

              {showVideo && (
                <div className="absolute inset-0 flex justify-center items-center -z-10 opacity-0 pointer-events-none">
                  <iframe
                    width="100"
                    height="100"
                    src="https://www.youtube.com/embed/QRidtXn0u7k?autoplay=1"
                    title="Billie Jean - Michael Jackson (Lyrics)"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  ></iframe>
                </div>
              )}
            </div>
          </div>
        </section>
        <section>
          <div className="flex gap-[84px] shadow-xl justify-center items-center pb-[80px]">
            <img src={sunshine} alt="logo-imge-sunpurauhan" />
            <img src={purse} alt="logo-imge-sunpurauhan" />
            <img src={auto} alt="logo-imge-sunpurauhan" />
            <img src={hande} alt="logo-imge-sunpurauhan" />
          </div>
        </section>
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-between gap-10 ">
            <div className="flex gap-[30px] items-center justify-center">
              <img src={always} alt="" />
              <div className="text-black">
                <p className="text-black font-semibold text-[25px] mb-[9px]">
                  Always in style!
                </p>
                <p className="text-gray-500 mb-[20px]">
                  The standard chunk of Lorem Ipsum below <br /> for those
                  interested. The standard chunk <br /> of for those interested.
                </p>
                <div className="flex mb-[15px]">
                  <p>$ 249.99</p>/
                  <p className="text-gray-500 line-through">$ 249.99</p>
                </div>
                <div className="text-red-500 flex gap-1">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
              </div>
            </div>
            <div className="flex gap-[30px] items-center justify-center">
              <img src={naushnik} alt="" />
              <div className="text-black">
                <p className="text-black font-semibold text-[25px] mb-[9px]">
                  Always in style!
                </p>
                <p className="text-gray-500 mb-[20px]">
                  The standard chunk of Lorem Ipsum below <br /> for those
                  interested. The standard chunk <br /> of for those interested.
                </p>
                <div className="flex mb-[15px]">
                  <p>$ 249.99</p>/
                  <p className="text-gray-500 line-through">$ 249.99</p>
                </div>
                <div className="text-red-500 flex gap-1">
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                  <FontAwesomeIcon icon={faStar} />
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="skip-selection">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-between gap-10 ">
            <div className="fourk"></div>
          </div>
        </section>
        <section className="bg-[#F4F9FC]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-between  ">
            <div className="flex items-center justify-center gap-x-10">
              <img
                className="bg-[#247CC0]  rounded-[50%]"
                src={gril}
                alt="gril-image"
              />

              <div className="text-black flex flex-col items-center">
                <div className="flex flex-col justify-center items-center ">
                  <div className="flex flex-col  pr-[180px] ">
                    <p className="text-red-500">about Products</p>
                    <p className="text-[39px] font-semibold">
                      About For Products
                    </p>
                    <br />
                  </div>
                  <div className="">
                    <div className="">
                      <p>
                        There are many variations of passages of Lorem Ipsum
                        available, but the majority have suffered alteration in
                        some form, by injected humour, or randomised words which
                        don't look even slightly have suffered believable. If
                        you are going to use a passage of Lorem Ipsum, you need
                        to be sure there isn't anything embarrassing hidden in
                        the middle of text.
                      </p>
                      <br />
                    </div>
                    <p className="flex gap-2">
                      <img src={check} alt="check-image" />
                      There are many variations of passages of Lorem Ipsum
                    </p>
                    <br />
                    <p className="flex gap-2">
                      <img src={check} alt="check-image" />
                      There are many variations of passages of Lorem Ipsum
                    </p>
                    <br />
                    <p className="flex gap-2">
                      <img src={check} alt="check-image" />
                      There are many variations of passages of Lorem Ipsum
                    </p>
                    <br />
                    <p className="flex gap-2">
                      <img src={check} alt="check-image" />
                      There are many variations of passages of Lorem Ipsum
                    </p>
                    <br />
                    <p className="flex gap-2">
                      <img src={check} alt="check-image" />
                      There are many variations of passages of Lorem Ipsum
                    </p>
                    <br />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center gap-10 flex-col ">
            <div className="flex flex-col items-center justify-center">
              <p className="text-red-500">New Products</p>
              <p className="text-black font-bold text-[44px]">
                Popular Products
              </p>
              <div className=" text-gray-400  flex items-center justify-between gap-[30px] text-[14px]">
                <a className="hover:text-[#C72535]" href="#">
                  Recent arrival
                </a>
                <a className="hover:text-[#C72535]" href="#">
                  Recent arrival
                </a>
                <a className="hover:text-[#C72535]" href="#">
                  Recent arrival
                </a>
                <a className="hover:text-[#C72535]" href="#">
                  Recent arrival
                </a>
              </div>
            </div>
            <div className="flex flex-wrap gap-[25px]  ">
              <div className="text-black p-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <p>Get up to 10% off Today Only!</p>
                <img src={mouse} alt="" />
                <div className="bg-[#FAFAFA] p-[25px]">
                  <div className="flex gap-[70px] bg-[#FAFAFA]">
                    <img src={sava} alt="logom-image" />
                    <img src={pusk} alt="logom-image" />
                    <img src={like} alt="logom-image" />
                    <img src={rept} alt="logom-image" />
                  </div>
                  <div className="flex mb-[15px] mt-[42px] bg-[#FAFAFA]">
                    <p>$ 249.99</p>/
                    <p className="text-gray-500 line-through">$ 249.99</p>
                  </div>
                </div>
              </div>
              <div className="text-black p-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <p>Get up to 10% off Today Only!</p>
                <img src={speak} alt="speaker-svg" />
                <div className="bg-[#FAFAFA] p-[25px]">
                  <div className="flex gap-[70px] bg-[#FAFAFA]">
                    <img src={sava} alt="logom-image" />
                    <img src={pusk} alt="logom-image" />
                    <img src={like} alt="logom-image" />
                    <img src={rept} alt="logom-image" />
                  </div>
                  <p className="font-semibold text-[24px] mt-[42px]">
                    Black iPhone Speaker
                  </p>
                  <div className="flex mb-[15px] bg-[#FAFAFA]">
                    <p>$ 249.99</p>/
                    <p className="text-gray-500 line-through">$ 249.99</p>
                  </div>
                </div>
              </div>
              <div className="text-black p-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <p>Get up to 10% off Today Only!</p>
                <img
                  className="pt-[50px] pb-[126px]"
                  src={keyboard}
                  alt="keyboard-svg"
                />
                <div className="bg-[#FAFAFA] p-[25px]">
                  <div className="flex gap-[70px] bg-[#FAFAFA]">
                    <img src={sava} alt="logom-image" />
                    <img src={pusk} alt="logom-image" />
                    <img src={like} alt="logom-image" />
                    <img src={rept} alt="logom-image" />
                  </div>
                  <p className="font-semibold text-[24px] mt-[42px]">
                    Black iPhone Speaker
                  </p>
                  <div className="flex mb-[15px] bg-[#FAFAFA]">
                    <p>$ 249.99</p>/
                    <p className="text-gray-500 line-through">$ 249.99</p>
                  </div>
                </div>
              </div>
              <div className="text-black p-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <p>Get up to 10% off Today Only!</p>
                <img src={speak} alt="speaker-svg" />
                <div className="bg-[#FAFAFA] p-[25px]">
                  <div className="flex gap-[70px] bg-[#FAFAFA]">
                    <img src={sava} alt="logom-image" />
                    <img src={pusk} alt="logom-image" />
                    <img src={like} alt="logom-image" />
                    <img src={rept} alt="logom-image" />
                  </div>
                  <p className="font-semibold text-[24px] mt-[42px]">
                    Black iPhone Speaker
                  </p>
                  <div className="flex mb-[15px] bg-[#FAFAFA]">
                    <p>$ 249.99</p>/
                    <p className="text-gray-500 line-through">$ 249.99</p>
                  </div>
                </div>
              </div>
              <div className="text-black p-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <p>Get up to 10% off Today Only!</p>
                <img src={speak} alt="speaker-svg" />
                <div className="bg-[#FAFAFA] p-[25px]">
                  <div className="flex gap-[70px] bg-[#FAFAFA]">
                    <img src={sava} alt="logom-image" />
                    <img src={pusk} alt="logom-image" />
                    <img src={like} alt="logom-image" />
                    <img src={rept} alt="logom-image" />
                  </div>
                  <p className="font-semibold text-[24px] mt-[42px]">
                    Black iPhone Speaker
                  </p>
                  <div className="flex mb-[15px] bg-[#FAFAFA]">
                    <p>$ 249.99</p>/
                    <p className="text-gray-500 line-through">$ 249.99</p>
                  </div>
                </div>
              </div>
              <div className="text-black p-[20px] shadow-[0_10px_30px_rgba(0,0,0,0.12)]">
                <p>Get up to 10% off Today Only!</p>
                <img src={speak} alt="speaker-svg" />
                <div className="bg-[#FAFAFA] p-[25px]">
                  <div className="flex gap-[70px] bg-[#FAFAFA]">
                    <img src={sava} alt="logom-image" />
                    <img src={pusk} alt="logom-image" />
                    <img src={like} alt="logom-image" />
                    <img src={rept} alt="logom-image" />
                  </div>
                  <p className="font-semibold text-[24px] mt-[42px]">
                    Black iPhone Speaker
                  </p>
                  <div className="flex mb-[15px] bg-[#FAFAFA]">
                    <p>$ 249.99</p>/
                    <p className="text-gray-500 line-through">$ 249.99</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 flex items-center justify-center gap-10 ">
            <div className="flex flex-col items-center justify-center">
              <div className="flex flex-col items-center justify-center">
                <p className="text-red-500">New Products</p>
                <p className="text-black font-bold text-[44px]">
                  An enormous storehouse of facts
                </p>
                <p className="text-gray-400 text-center">
                  The standard chunk of Lorem Ipsum used since the 1500s is{" "}
                  <br /> reproduced below for those interested.
                </p>
              </div>

              <div className="flex gap-12 mt-[100px]">
                <div className="fex flex-col items-center justify-center">
                  <img
                    className="shadow-[0_10px_30px_rgba(0,0,0,0.12)] mb-[30px]"
                    src={turbin}
                    alt="turbin-svg"
                  />
                  <img
                    className="shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
                    src={ipad}
                    alt="ipad-svg"
                  />
                </div>
                <div className="flex flex-col justify-center items-center">
                  <img
                    className="shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
                    src={dron}
                    alt="dron-img"
                  />
                  <img
                    className="shadow-[0_10px_30px_rgba(0,0,0,0.12)] mt-[30px] mb-[30px]"
                    src={makaron}
                    alt="makrin-img"
                  />
                  <img
                    className="shadow-[0_10px_30px_rgba(0,0,0,0.12)]"
                    src={mac}
                    alt="mac-img"
                  />
                </div>
                <div className="lubin">
                  <img src={iphone} alt="iphone" />
                  <img src={naun} alt="uzuk" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer>
          <nav className="text-black flex items-center justify-center gap-[323px] mt-[100px] bg-[#F4F9FC] p- py-16 ">
            <div className="flex flex-col">
              <p className="text-red-500">User Contact</p>
              <p className="font-bold text-[25px]">
                Contact Us for those interested.
              </p>
              <p className="text-[13px] text-gray-600">
                The standard chunk of Lorem Ipsum used since the is <br />{" "}
                reproduced below for those interested.
              </p>
            </div>
            <div className="flex w-[450px] h-12">
              <input
                type="email"
                placeholder="Enter your email address"
                className="flex-1 px-6 border border-gray-200 outline-none text-gray-500"
              />

              <button className="px-8 bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
                SUBSCRIBE
              </button>
            </div>
          </nav>
          <nav className="flex items-center justify-between pb-[70px] bg-black pl-[230px] pr-[230px] py-16" >
            <div>
              <img src={r} alt="logo" className="w-16 mb-6" />

              <p className="text-gray-400 text-sm leading-7">
                STORE - worldwide fashion store since 1978.
                <br />
                We sell over 1000+ branded products on
                <br />
                our web-site.
              </p>
            </div>

            <div>
              <h3 className="font-bold uppercase mb-6">Information</h3>

              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-white cursor-pointer">
                  New Collection
                </li>
                <li className="hover:text-white cursor-pointer">About Store</li>
                <li className="hover:text-white cursor-pointer">Contact Us</li>
                <li className="hover:text-white cursor-pointer">Latest News</li>
                <li className="hover:text-white cursor-pointer">Our Sitemap</li>
                <li className="hover:text-white cursor-pointer">
                  Orders History
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold uppercase mb-6">Footer Menu</h3>

              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-white cursor-pointer">
                  Instagram profile
                </li>
                <li className="hover:text-white cursor-pointer">
                  New Collection
                </li>
                <li className="hover:text-white cursor-pointer">Contact Us</li>
                <li className="hover:text-white cursor-pointer">Latest News</li>
                <li className="hover:text-white cursor-pointer">
                  Terms & Conditions
                </li>
                <li className="hover:text-white cursor-pointer">
                  Purchase Theme
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold uppercase mb-6">Useful Links</h3>

              <ul className="space-y-4 text-gray-400">
                <li className="hover:text-white cursor-pointer">
                  Instagram profile
                </li>
                <li className="hover:text-white cursor-pointer">
                  New Collection
                </li>
                <li className="hover:text-white cursor-pointer">Contact Us</li>
                <li className="hover:text-white cursor-pointer">Latest News</li>
                <li className="hover:text-white cursor-pointer">
                  Terms & Conditions
                </li>
                <li className="hover:text-white cursor-pointer">
                  Purchase Theme
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold uppercase mb-6">About The Store</h3>

              <p className="text-gray-400 text-sm leading-7 mb-8">
                STORE - worldwide fashion store since 1978.
                <br />
                We sell over 1000+ branded products on
                <br />
                our web-site.
              </p>

              <div className="flex gap-5 text-xl">
                <i className="fa-brands fa-facebook-f"></i>
                <i className="fa-brands fa-instagram"></i>
                <i className="fa-brands fa-twitter"></i>
                <i className="fa-brands fa-linkedin-in"></i>
                <i className="fa-brands fa-youtube"></i>
              </div>

              <p className="mt-8 text-gray-400">🌐 English</p>
            </div>
          </nav>
      </footer>
    </div>
  );
};

export default App;
