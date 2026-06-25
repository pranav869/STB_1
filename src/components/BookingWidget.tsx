import React, { useState } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import LocationInput from "./LocationInput";
import MapComponent from "./MapComponent";
import { useAuth } from "../context/AuthContext";
import { motion, AnimatePresence } from "motion/react";

export default function BookingWidget({
  activeTab,
  setActiveTab,
}: {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}) {
  const [pickup, setPickup] = useState("");
  const [pickupCoords, setPickupCoords] = useState<{
    lat: number;
    lon: number;
  } | null>(null);
  const [destination, setDestination] = useState("");
  const [destinationCoords, setDestinationCoords] = useState<{
    lat: number;
    lon: number;
  } | null>(null);
  const [date, setDate] = useState<Date | null>(null);
  const [time, setTime] = useState("10:00");
  const [duration, setDuration] = useState("2");
  const [passengers, setPassengers] = useState("1");
  const [flightNumber, setFlightNumber] = useState("");
  const [airport, setAirport] = useState("Singapore Changi Airport (SIN)");
  const [pickupType, setPickupType] = useState("Arrival");
  const [terminal, setTerminal] = useState("T1");

  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { user } = useAuth(); // ADDED: get current user

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const searchParams = {
        bookingType: activeTab,
        pickup:
          activeTab === "airport" && pickupType === "Arrival"
            ? `${airport} - ${terminal}`
            : pickup,
        pickupCoords,
        destination:
          activeTab === "airport" && pickupType === "Departure"
            ? `${airport} - ${terminal}`
            : destination,
        destinationCoords,
        date: date?.toISOString(),
        time,
        duration: parseInt(duration),
        passengers: parseInt(passengers),
        flightNumber,
        pickupType,
        airport,
        terminal,
      };

      const response = await axios.post("/api/search", searchParams);

      // Store results in session storage for local component use
      sessionStorage.setItem(
        "bookingSearch",
        JSON.stringify({
          searchParams,
          results: response.data.vehicles,
          tripMetadata: {
            travelDistance: response.data.travelDistance,
            travelTime: response.data.travelTime,
            eta: response.data.eta,
          },
        }),
      );

      if (!user) {
        let sessionId = localStorage.getItem("guestSessionId");
        if (!sessionId) {
          sessionId = Math.random().toString(36).substring(2, 15);
          localStorage.setItem("guestSessionId", sessionId);
        }
        await axios.post("/api/booking-drafts", { sessionId, searchParams });
        navigate("/booking");
      } else {
        // Authenticated -> Customer New Booking Page
        if (window.location.pathname !== "/customer/new-booking") {
          navigate("/customer/new-booking");
        } else {
          // Create a custom event to notify NewBooking to load results
          const event = new CustomEvent("bookingSearchEvt");
          window.dispatchEvent(event);
        }
      }
    } catch (error) {
      console.error(error);
      alert("Error finding vehicles. Please check your inputs.");
    } finally {
      setIsLoading(false);
    }
  };

  const generateTimeOptions = () => {
    const options = [];
    for (let h = 0; h < 24; h++) {
      for (let m = 0; m < 60; m += 15) {
        const hour = h.toString().padStart(2, "0");
        const min = m.toString().padStart(2, "0");
        options.push(`${hour}:${min}`);
      }
    }
    return options;
  };

  const timeOptions = generateTimeOptions();

  return (
    <div className="bg-white rounded-[24px] shadow-[0_24px_50px_-12px_rgba(0,0,0,0.15)] border border-gray-100 overflow-hidden flex flex-col mt-4 relative z-10 backdrop-blur-xl">
      <div className="flex overflow-x-auto no-scrollbar border-b border-gray-100 bg-gray-50/80 relative">
        {["hourly", "daily", "airport", "tour"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 min-w-[120px] md:min-w-0 py-4 md:py-5 text-xs md:text-sm font-semibold transition-colors flex flex-col items-center justify-center gap-1 relative ${activeTab === tab ? "text-slate-900 bg-white" : "text-gray-500 hover:text-slate-900 hover:bg-white/50"}`}
          >
            {tab === "hourly" && "Hourly Booking"}
            {tab === "daily" && "Daily Booking"}
            {tab === "airport" && "Airport Transfer"}
            {tab === "tour" && "Tour Packages"}
            {activeTab === tab && (
              <motion.div
                layoutId="activeTabUnderline"
                className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#E9A23B] rounded-t-full shadow-[0_-2px_10px_rgba(233,162,59,0.5)]"
                initial={false}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
            )}
          </button>
        ))}
      </div>

      <div className="p-6 md:p-10">
        {activeTab === "tour" ? (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="text-center py-10"
          >
            <h3 className="text-2xl font-bold mb-4 tracking-tight">
              Explore Our Curated Singapore Experiences
            </h3>
            <p className="text-gray-500 mb-8 max-w-lg mx-auto">
              Discover the Night Safari, City Discovery, and more carefully
              selected premium tours.
            </p>
            <button
              onClick={() => {
                document
                  .getElementById("experiences")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
              className="bg-[#E9A23B] text-black font-semibold py-3 px-10 rounded-full hover:scale-105 hover:shadow-[0_8px_24px_rgba(233,162,59,0.3)] transition-all uppercase tracking-wider text-sm"
            >
              View Tours
            </button>
          </motion.div>
        ) : (
          <>
            <AnimatePresence mode="wait">
              <motion.form
                key={activeTab}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                onSubmit={handleSearch}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 items-end gap-6 w-full mb-8"
              >
                {/* Form fields here */}
                {activeTab === "airport" && (
                  <div className="w-full lg:col-span-2">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Airport Details
                    </label>
                    <div className="flex flex-col md:flex-row gap-2">
                      <div className="flex gap-2 w-full md:w-2/3">
                        <select
                          value={airport}
                          onChange={(e) => setAirport(e.target.value)}
                          className="w-1/2 px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white"
                        >
                          <option value="Singapore Changi Airport (SIN)">
                            Changi Airport
                          </option>
                          <option value="Seletar Airport (XSP)">
                            Seletar Airport
                          </option>
                        </select>
                        <select
                          value={terminal}
                          onChange={(e) => setTerminal(e.target.value)}
                          className="w-1/2 px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white"
                        >
                          {airport.includes("Changi") ? (
                            <>
                              <option value="T1">Terminal 1</option>
                              <option value="T2">Terminal 2</option>
                              <option value="T3">Terminal 3</option>
                              <option value="T4">Terminal 4</option>
                            </>
                          ) : (
                            <option value="Main">Main Terminal</option>
                          )}
                        </select>
                      </div>
                      <div className="flex gap-2 w-full md:w-1/3">
                        <select
                          value={pickupType}
                          onChange={(e) => setPickupType(e.target.value)}
                          className="w-1/2 md:w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white"
                        >
                          <option value="Arrival">Arrival</option>
                          <option value="Departure">Departure</option>
                        </select>
                        <input
                          required
                          value={flightNumber}
                          onChange={(e) => setFlightNumber(e.target.value)}
                          className="w-1/2 md:w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm"
                          placeholder="Flight (e.g. SQ321)"
                        />
                      </div>
                    </div>
                  </div>
                )}

                <div
                  className={`w-full ${activeTab === "airport" ? "lg:col-span-2" : "lg:col-span-1"}`}
                >
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    {activeTab === "airport"
                      ? pickupType === "Arrival"
                        ? "Destination (Hotel/Condo)"
                        : "Pickup Location"
                      : "Pickup Location"}
                  </label>
                  <LocationInput
                    value={pickup}
                    onChange={setPickup}
                    onSelect={(lat, lon) => setPickupCoords({ lat, lon })}
                    required
                  />
                </div>

                {(activeTab === "daily" || activeTab === "hourly") && (
                  <div className="w-full">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Drop Location
                    </label>
                    <LocationInput
                      value={destination}
                      onChange={setDestination}
                      onSelect={(lat, lon) =>
                        setDestinationCoords({ lat, lon })
                      }
                      placeholder="As directed"
                    />
                  </div>
                )}

                <div className="w-full">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    {activeTab === "daily" ? "Start Date" : "Pickup Date"}
                  </label>
                  <DatePicker
                    selected={date}
                    onChange={(date: Date | null) => setDate(date)}
                    minDate={new Date()}
                    dateFormat="dd/MM/yyyy"
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm focus:ring-primary focus:border-primary"
                    placeholderText="DD/MM/YYYY"
                    required
                  />
                </div>

                <div className="w-full">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Pickup Time
                  </label>
                  <select
                    value={time}
                    onChange={(e) => setTime(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white"
                    required
                  >
                    {timeOptions.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                {(activeTab === "hourly" || activeTab === "daily") && (
                  <div className="w-full">
                    <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      Duration ({activeTab === "hourly" ? "Hours" : "Days"})
                    </label>
                    <select
                      value={duration}
                      onChange={(e) => setDuration(e.target.value)}
                      className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white"
                      required
                    >
                      {activeTab === "hourly"
                        ? [2, 3, 4, 5, 6, 8, 10, 12].map((h) => (
                            <option key={h} value={h}>
                              {h} Hours
                            </option>
                          ))
                        : Array.from({ length: 30 }, (_, i) => i + 1).map(
                            (d) => (
                              <option key={d} value={d}>
                                {d} {d === 1 ? "Day" : "Days"}
                              </option>
                            ),
                          )}
                    </select>
                  </div>
                )}

                <div className="w-full">
                  <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                    Passengers
                  </label>
                  <select
                    value={passengers}
                    onChange={(e) => setPassengers(e.target.value)}
                    className="w-full px-3 py-2.5 border border-gray-200 rounded-lg text-sm bg-white"
                    required
                  >
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13].map((p) => (
                      <option key={p} value={p}>
                        {p}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="w-full lg:col-span-1 mt-4 lg:mt-0 ml-auto">
                  <button
                    type="submit"
                    disabled={
                      isLoading ||
                      !date ||
                      (activeTab === "airport" && !flightNumber)
                    }
                    className="flex items-center justify-center h-[46px] bg-gradient-to-r from-[#E9A23B] to-[#D48D2A] text-black font-semibold py-2 px-8 rounded-xl hover:scale-[1.02] hover:shadow-[0_8px_24px_rgba(233,162,59,0.3)] transition-all whitespace-nowrap w-full text-sm disabled:opacity-50 tracking-wide"
                  >
                    {isLoading ? "Searching..." : "Search Fleet"}
                  </button>
                </div>
              </motion.form>
            </AnimatePresence>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              <MapComponent
                pickupCoords={pickupCoords}
                destinationCoords={destinationCoords}
                className="h-64 mt-4 rounded-xl shadow-inner border border-gray-100"
              />
            </motion.div>
          </>
        )}
      </div>
    </div>
  );
}
