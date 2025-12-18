import { Separator } from "@/components/ui/separator"
import { SidebarTrigger } from "@/components/ui/sidebar"

export function SiteHeader({ isLine = true }) {
  return (
    <header
      className="flex h-(--header-height) shrink-0 items-center gap-2 border-b transition-[width,height] ease-linear group-has-data-[collapsible=icon]/sidebar-wrapper:h-(--header-height)">
      <div className="flex w-full items-center gap-1 px-4 lg:gap-2 lg:px-6">
        
        <SidebarTrigger className="-ml-1" />
        <Separator orientation="vertical" className="mx-2 data-[orientation=vertical]:h-4" />

        <div>
          {isLine ? (
            <h1 className="text-base italic ">
              “The example of those who spend their wealth in the way of Allah is like a seed [of grain] 
              which grows seven spikes; in each spike is a hundred grains. And Allah multiplies [His reward] 
              for whom He wills. And Allah is all-Encompassing and Knowing.” 
              <span className="font-semibold"> (Al-Baqarah 2:261)</span>
            </h1>
          ) : (
            <h1 className="text-lg font-bold text-green-700">Sadqah Zakaat</h1>
          )}
        </div> 

        <div className="ml-auto flex items-center gap-2">
        </div>
      </div>
    </header>
  )
}