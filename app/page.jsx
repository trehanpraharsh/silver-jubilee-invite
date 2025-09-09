"use client"

import { Heart, Calendar, MapPin, Sparkles, Crown, Flower2, Menu, X, Music, PartyPopper } from "lucide-react"
import { useState } from "react"

export default function WeddingInvitation() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const scrollToSection = (sectionId) => {
    console.log("[v0] Scrolling to section:", sectionId)
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({
        behavior: "smooth",
        block: "start",
      })
      setIsMenuOpen(false)
    } else {
      console.log("[v0] Element not found:", sectionId)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-rose-50 to-amber-50">
      <nav className="fixed top-0 left-0 z-50 p-4">
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="bg-gradient-to-br from-purple-600 to-rose-600 text-white p-4 rounded-full shadow-2xl border-2 border-white/20 hover:from-purple-700 hover:to-rose-700 transition-all duration-300 transform hover:scale-110 backdrop-blur-sm"
        >
          {isMenuOpen ? (
            <X className="w-6 h-6 transition-transform duration-300 rotate-90" />
          ) : (
            <Menu className="w-6 h-6 transition-transform duration-300" />
          )}
        </button>

        {isMenuOpen && (
          <div className="absolute top-20 left-0 bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl border-2 border-purple-200/50 p-8 min-w-[280px] transform animate-in slide-in-from-left-5 duration-300">
            <div className="absolute -top-2 left-6 w-4 h-4 bg-white/95 border-l-2 border-t-2 border-purple-200/50 transform rotate-45"></div>
            <ul className="space-y-4">
              <li>
                <button
                  onClick={() => scrollToSection("home")}
                  className="w-full text-left px-6 py-3 text-purple-900 hover:bg-gradient-to-r hover:from-purple-100 hover:to-rose-100 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center gap-3 group"
                >
                  <Heart className="w-5 h-5 text-rose-600 group-hover:scale-110 transition-transform duration-200" />
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("events")}
                  className="w-full text-left px-6 py-3 text-purple-900 hover:bg-gradient-to-r hover:from-purple-100 hover:to-rose-100 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center gap-3 group"
                >
                  <Crown className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform duration-200" />
                  Events
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("celebration-details")}
                  className="w-full text-left px-6 py-3 text-purple-900 hover:bg-gradient-to-r hover:from-purple-100 hover:to-rose-100 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center gap-3 group"
                >
                  <Flower2 className="w-5 h-5 text-rose-600 group-hover:scale-110 transition-transform duration-200" />
                  Celebration Details
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("where-when")}
                  className="w-full text-left px-6 py-3 text-purple-900 hover:bg-gradient-to-r hover:from-purple-100 hover:to-rose-100 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center gap-3 group"
                >
                  <MapPin className="w-5 h-5 text-purple-600 group-hover:scale-110 transition-transform duration-200" />
                  Where & When
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("dress-code")}
                  className="w-full text-left px-6 py-3 text-purple-900 hover:bg-gradient-to-r hover:from-purple-100 hover:to-rose-100 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center gap-3 group"
                >
                  <Sparkles className="w-5 h-5 text-amber-600 group-hover:scale-110 transition-transform duration-200" />
                  Dress Code Guide
                </button>
              </li>
              <li>
                <button
                  onClick={() => scrollToSection("save-date")}
                  className="w-full text-left px-6 py-3 text-purple-900 hover:bg-gradient-to-r hover:from-purple-100 hover:to-rose-100 rounded-xl transition-all duration-300 font-semibold text-lg flex items-center gap-3 group"
                >
                  <Calendar className="w-5 h-5 text-rose-600 group-hover:scale-110 transition-transform duration-200" />
                  Save the Date
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="relative min-h-screen flex items-end justify-center px-4 py-12 overflow-hidden"
      >
        <div
          className="absolute inset-0 bg-cover bg-no-repeat"
          style={{
            backgroundImage: `url(/MaaPapa.jpeg)`,
            backgroundPosition: "center top",
          }}
        ></div>
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/60 via-rose-900/60 to-amber-900/60"></div>
        <div className="relative z-10 text-center max-w-4xl mx-auto mb-24">
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <Heart
                className="w-16 h-16 text-rose-300 animate-pulse"
                fill="currentColor"
              />
              <Sparkles className="absolute -top-2 -right-2 w-6 h-6 text-amber-300 animate-bounce" />
            </div>
          </div>

          <div>
            <h1 className="text-4xl md:text-7xl font-serif text-white mb-4 tracking-wide font-bold drop-shadow-2xl">
              #PradeepKiHarsha
            </h1>

            <div className="w-32 h-1 bg-gradient-to-r from-purple-400 via-rose-400 to-amber-400 mx-auto mb-6 rounded-full"></div>

            <h2 className="text-2xl md:text-4xl font-light text-white tracking-wider font-semibold drop-shadow-lg">
              Celebrating 25 Years of Togetherness!
            </h2>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/80 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/80 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* Let The Festivities Begin */}
      <section
        id="events"
        className="py-16 md:py-24 px-4 bg-gradient-to-r from-purple-100 via-rose-100 to-amber-100"
      >
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center mb-8">
            <Crown className="w-8 h-8 text-amber-600 mr-3" />
            <h2 className="text-3xl md:text-5xl font-serif text-purple-900">
              Let The Festivities Begin!
            </h2>
            <Crown className="w-8 h-8 text-amber-600 ml-3" />
          </div>

          <div className="grid md:grid-cols-3 gap-8 md:gap-12 mt-12">
            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-lg border border-purple-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <PartyPopper
                className="w-12 h-12 text-rose-600 mx-auto mb-4"
                fill="currentColor"
              />
              <h3 className="text-xl md:text-2xl font-semibold text-purple-800 mb-3">
                Two Days of Celebration
              </h3>
              <p className="text-gray-700 text-lg">
                28th Oct - 29th Oct:
                <br />A celebration of love and joy
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-lg border border-purple-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <Music className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-xl md:text-2xl font-semibold text-purple-800 mb-3">
                Vibrant Celebrations
              </h3>
              <p className="text-gray-700 text-lg">
                From intimate rituals to grand reception
              </p>
            </div>

            <div className="bg-white/70 backdrop-blur-sm rounded-xl p-6 md:p-8 shadow-lg border border-purple-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <Heart
                className="w-12 h-12 text-rose-600 mx-auto mb-4"
                fill="currentColor"
              />
              <h3 className="text-xl md:text-2xl font-semibold text-purple-800 mb-3">
                Love Story Continues
              </h3>
              <p className="text-gray-700 text-lg">
                Be the part of our most cherished moments
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Celebration Details */}
      <section
        id="celebration-details"
        className="py-16 md:py-24 px-4 bg-gradient-to-br from-rose-50 to-purple-50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Flower2 className="w-8 h-8 text-rose-600 mr-3 animate-pulse" />
              <h2 className="text-3xl md:text-5xl font-serif text-purple-900 mb-4">
                Celebration Details
              </h2>
              <Flower2 className="w-8 h-8 text-rose-600 ml-3 animate-pulse" />
            </div>
          </div>

          <div className="space-y-8">
            <div className="bg-gradient-to-r from-rose-600/10 to-purple-600/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-rose-200/50 hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                <div className="bg-rose-600 text-white rounded-full p-3 flex-shrink-0">
                  <Flower2 className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold text-purple-800 mb-2">
                    Phoolon ki Bahar
                  </h3>
                  <p className="text-gray-700 mb-2">
                    A beautiful celebration filled with flowers, colors, and
                    traditional rituals of Haldi and Mehandi
                  </p>
                </div>
                <div className="bg-rose-100 text-rose-800 px-4 py-2 rounded-full font-medium">
                  28th Oct - 4:00 PM
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-purple-600/10 to-amber-600/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-purple-200/50 hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                <div className="bg-purple-600 text-white rounded-full p-3 flex-shrink-0">
                  <Heart className="w-6 h-6" fill="currentColor" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold text-purple-800 mb-2">
                    Varmala & Carnival
                  </h3>
                  <p className="text-gray-700 mb-2">
                    The sacred exchange of garlands followed by carnival
                    celebrations
                  </p>
                </div>
                <div className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-medium">
                  29th Oct - 11:00 AM
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-amber-600/10 to-rose-600/10 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-amber-200/50 hover:shadow-xl transition-all duration-300">
              <div className="flex flex-col md:flex-row items-start md:items-center gap-4 md:gap-6">
                <div className="bg-amber-600 text-white rounded-full p-3 flex-shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl md:text-2xl font-semibold text-purple-800 mb-2">
                    Shaam Shandaar
                  </h3>
                  <p className="text-gray-700 mb-2">
                    An evening of grandeur, elegance, and memorable celebrations
                    with various performances
                  </p>
                </div>
                <div className="bg-amber-100 text-amber-800 px-4 py-2 rounded-full font-medium">
                  29th Oct - 7:30 PM
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Venue & When */}
      <section
        id="where-when"
        className="py-16 md:py-24 px-4 bg-gradient-to-br from-purple-100 via-rose-100 to-amber-100"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex items-center justify-center mb-12">
            <MapPin className="w-8 h-8 text-purple-600 mr-3 animate-pulse" />
            <h2 className="text-3xl md:text-5xl font-serif text-purple-900">
              Where & When
            </h2>
            <MapPin className="w-8 h-8 text-purple-600 ml-3 animate-pulse" />
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-purple-200/50 hover:shadow-xl transition-all duration-300">
              <MapPin className="w-12 h-12 text-rose-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-purple-800 mb-4">
                Venue
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To be revealed soon, Bhuj
              </p>
            </div>

            <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-purple-200/50 hover:shadow-xl transition-all duration-300">
              <Calendar className="w-12 h-12 text-amber-600 mx-auto mb-4" />
              <h3 className="text-2xl font-semibold text-purple-800 mb-4">
                Dates
              </h3>
              <p className="text-gray-700 text-lg mb-4">
                28th - 29th October, 2025
              </p>
              <div className="bg-rose-100 text-rose-800 px-4 py-2 rounded-full inline-block">
                <strong>RSVP by October 14, 2025</strong>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Dress Code Guide */}
      <section
        id="dress-code"
        className="py-16 md:py-24 px-4 bg-gradient-to-br from-rose-50 to-purple-50"
      >
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <div className="flex items-center justify-center mb-6">
              <Sparkles className="w-8 h-8 text-amber-600 mr-3 animate-pulse" />
              <h2 className="text-3xl md:text-5xl font-serif text-purple-900 mb-4">
                Dress Code Guide
              </h2>
              <Sparkles className="w-8 h-8 text-amber-600 ml-3 animate-pulse" />
            </div>
            <p className="text-xl text-gray-600">
              Look your best for each celebration
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <div className="bg-gradient-to-br from-rose-100 to-purple-100 rounded-2xl p-6 shadow-lg border border-rose-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-rose-600 text-white rounded-full p-3 w-fit mx-auto mb-4">
                <Flower2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-purple-800 mb-3 text-center">
                Phoolon ki Bahar
                <br />
                (Shades of Pink)
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <strong>Ladies:</strong> Indian Traditionals wear
                </p>
                <p>
                  <strong>Gentlemen:</strong> Ethnic Kurtas or Indo Western
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-purple-100 to-amber-100 rounded-2xl p-6 shadow-lg border border-purple-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-purple-600 text-white rounded-full p-3 w-fit mx-auto mb-4">
                <Heart className="w-6 h-6" fill="currentColor" />
              </div>
              <h3 className="text-xl font-semibold text-purple-800 mb-3 text-center">
                Varmala & Carnival
                <br />
                (Royal Elegance)
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <strong>Ladies:</strong> Traditional Lehengas or Sarees
                </p>
                <p>
                  <strong>Gentlemen:</strong> Sherwanis or Jodhpuris
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-br from-amber-100 to-rose-100 rounded-2xl p-6 shadow-lg border border-amber-200/50 hover:shadow-xl transition-all duration-300 hover:-translate-y-2">
              <div className="bg-amber-600 text-white rounded-full p-3 w-fit mx-auto mb-4">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-semibold text-purple-800 mb-3 text-center">
                Shaam Shandaar
                <br />
                (Glims & Shimmer)
              </h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p>
                  <strong>Ladies:</strong> Gowns or Indo Western wear
                </p>
                <p>
                  <strong>Gentlemen:</strong> Tuxedos or Suits or Blazers
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Save The Date */}
      <section
        id="save-date"
        className="py-16 md:py-24 px-4 bg-gradient-to-br from-purple-900 via-rose-900 to-amber-900 text-white"
      >
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <Heart
              className="w-16 h-16 text-rose-300 mx-auto animate-pulse"
              fill="currentColor"
            />
          </div>

          {/* <h2 className="text-3xl md:text-5xl font-serif mb-8">
            Save The Date!
          </h2> */}
          <div className="flex items-center justify-center mb-8">
            <Calendar className="w-8 h-8 text-rose-300 mr-3 animate-pulse" />
            <div className="">
              <h2 className="text-3xl md:text-5xl font-serif text-white">
                Save The Date!
              </h2>
            </div>
            <Calendar className="w-8 h-8 text-rose-300 ml-3 animate-pulse" />
          </div>

          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 md:p-12 border border-white/20">
            <p className="text-xl md:text-2xl leading-relaxed mb-6">
              Your presence at our celebration would mean the world to us.
            </p>
            <p className="text-lg md:text-xl leading-relaxed">
              We look forward to sharing our special day with you as we
              celebrate the milestone of love.
            </p>
            <br />
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
              <span className="text-lg font-medium">
                28th - 29th October, 2025
              </span>
            </div>
            <div className="bg-white/20 backdrop-blur-sm px-6 py-3 rounded-full border border-white/30">
              <span className="text-lg font-medium">Bhuj</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
