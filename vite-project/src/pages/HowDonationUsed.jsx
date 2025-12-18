import React from "react"
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts"
import { motion } from "framer-motion"
import { SiteHeader } from "../components/site-header"
import { AppSidebar } from "../components/app-sidebar"
import { SidebarProvider } from "../components/ui/sidebar"

const data = [
  { name: "WFP programmes", value: 62, color: "#4ade80" },
  { name: "Fundraising", value: 28, color: "#60a5fa" },
  { name: "Operational costs", value: 6, color: "#facc15" },
  { name: "Payment expenses", value: 4, color: "#f87171" },
]

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
}

const item = {
  hidden: { opacity: 0, y: 30 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6 } },
}

export default function HowDonationUsed({ isLine = false }) {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-x-hidden">
        <AppSidebar />
        <div className="flex-1 flex flex-col bg-gradient-to-b from-green-50 via-white to-green-50">
          <SiteHeader isLine={isLine} />
          <motion.div
            className="p-6 space-y-10 max-w-4xl mx-auto w-full"
            initial="hidden"
            animate="show"
            variants={container}
          >
            <motion.p
              className="text-gray-700 leading-relaxed text-lg text-center max-w-2xl mx-auto"
              variants={item}
            >
              Every donation matters. With transparency and trust, we ensure your
              Zakat and Sadaqah reach the right hands — from meals and education
              to healthcare and sustainable projects.
            </motion.p>
            <motion.div
              variants={item}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h2 className="text-3xl font-bold text-green-700 mb-4">
                🌱 Sadaqah Jariyah
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                A continuous charity that keeps giving. From water wells to
                schools, your sadaqah creates blessings that last for
                generations, even after you’ve left this world.
              </p>
            </motion.div>
            <motion.div
              variants={item}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h2 className="text-3xl font-bold text-green-700 mb-2">
                📊 Breakdown of Donations
              </h2>
              <p className="text-sm text-gray-500 mb-6">
                Effective as of 01/07/2024
              </p>
              <div className="w-full h-80 flex justify-center items-center">
                <ResponsiveContainer>
                  <PieChart>
                    <Pie
                      data={data}
                      dataKey="value"
                      outerRadius={120}
                      innerRadius={70}
                      paddingAngle={2}
                      animationDuration={1200}
                      stroke="white"
                      label={({ name, percent }) =>
                        `${name}: ${(percent * 100).toFixed(0)}%`
                      }
                      labelLine={false}
                    >
                      {data.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.color}
                          className="cursor-pointer"
                        />
                      ))}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <motion.ul
                className="mt-6 grid sm:grid-cols-2 gap-4"
                variants={container}
              >
                {data.map((d, i) => (
                  <motion.li
                    key={i}
                    variants={item}
                    className="flex items-center gap-3 bg-gray-50 p-4 rounded-xl shadow-sm hover:shadow-md transition"
                  >
                    <span
                      className="w-4 h-4 rounded-full"
                      style={{ backgroundColor: d.color }}
                    ></span>
                    <span className="font-medium text-gray-700">{d.name}</span>
                    <span className="ml-auto font-semibold text-gray-900">
                      {d.value}%
                    </span>
                  </motion.li>
                ))}
              </motion.ul>
            </motion.div>
            <motion.div
              variants={item}
              className="bg-white rounded-2xl shadow-md p-8 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
            >
              <h2 className="text-3xl font-bold text-green-700 mb-4">
                ❤️ Wadhua Welfare
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed">
                Through your Sadaqah and Zakat, Wadhua Welfare delivers food,
                education, healthcare, and shelter to those who need it most.
                Every penny is a step toward uplifting lives and building hope.
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SidebarProvider>
  )
}