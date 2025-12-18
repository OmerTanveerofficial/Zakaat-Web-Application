import React from "react"
import { motion } from "framer-motion"
import { SidebarProvider } from "@/components/ui/sidebar"
import { SiteHeader } from "@/components/site-header"
import { AppSidebar } from "@/components/app-sidebar"


export default function OrganizationInfo() {
  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full overflow-x-hidden">
        <AppSidebar />
        <div className="flex-1 flex flex-col bg-gradient-to-b from-green-50 via-white to-green-50">
          <SiteHeader isLine={false} />

          <motion.div
            className="p-6 space-y-10 max-w-3xl mx-auto w-full"
            initial="hidden"
            animate="show"
          >
            {/* Our Story */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Our Story Journey of Impact and Transformation Through Dedicated Efforts
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Our story began with a vision to create meaningful impact, driven by compassion and dedication. 
                Through focused efforts and collaboration, we have transformed communities and provided hope 
                to those in need. Our programs address challenges ranging from poverty alleviation to health 
                care and education.
              </p>
            </motion.div>

            {/* What is Sadqah Zakaat */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                What is Sadqah Zakaat?
              </h2>
              <p className="text-gray-600 leading-relaxed">
                Sadqah and Zakaat are forms of charitable giving in Islam that are used to support the less 
                fortunate. They are essential components of the Islamic faith, providing a way for individuals 
                to contribute to the welfare of society.
              </p>
            </motion.div>

            {/* CEO Section */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                CEO and Founder of Wadduha Welfare Organization
              </h2>
              <div className="flex items-center space-x-4">
                <img
                  src="/images/ceo.jpg"  
                  alt="CEO"
                  className="w-28 h-28 object-cover rounded-xl shadow"
                />
                <div>
                  <p className="text-lg font-semibold text-gray-800">Zuha Rashid</p>
                  <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                    Zuha Rashid has been leading the organization with dedication 
                    and vision. Her work continues to inspire communities and create 
                    meaningful impact worldwide.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Program Director */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">
                Program Director & Founder of Sadqahzakaat.com
              </h2>
              <div className="flex items-center space-x-4">
                <img
                  src="/images/director.jpg"
                  alt="Program Director"
                  className="w-28 h-28 object-cover rounded-xl shadow"
                />
                <div>
                  <p className="text-lg font-semibold text-gray-800">
                    Amir Muhammad Azeem
                  </p>
                  <p className="text-gray-600 mt-2 text-sm leading-relaxed">
                    Amir Muhammad Azeem, the founder of Sadqahzakaat.com, has been a 
                    driving force behind the platform's success. His dedication to 
                    providing an easy-to-use platform for Zakaat donations has 
                    transformed the way people contribute to charity.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Communication Director */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-white rounded-2xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-2">
                Communication Director
              </h2>
              <p className="text-gray-700">Nauman Anjum</p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </SidebarProvider>
  )
}