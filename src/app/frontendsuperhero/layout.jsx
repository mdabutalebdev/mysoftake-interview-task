 
import SuperHeroNav from "@/components/SuperHeroNav";

export default function FrontendLayout({ children }) {
  return (
   
    <div className="font-roboto">
     <SuperHeroNav/>
       <main className=" ">
        {children}
        
        </main>
    </div>
  );
}
