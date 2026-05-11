
import Image from "next/image";
import { App_data } from '../constants';


export default function Home() {
  return (
    <div className="bg-[url('/images/pattern-confetti.svg')] bg-black bg-cover h-screen w-screen flex flex-col items-center justify-center">


      <div className="flex flex-row w-310  items-center justify-between py-15 pt-1  text-xl text-white">
        <Image src="images/logo-large.svg" alt="logo" width={150} height={70} />
        <h1 className="flex flex-row gap-4"> <Image src="images/icon-personal-best.svg" alt="icon" width={20} height={8} />  Personal Best:<span className="text-xl text-white">92WPM</span></h1>
      </div>
      <div className="flex flex-col py-5">
        <div className="flex flex-row  w-310  gap-5  justify-between">
          <div className="flex flex-row text-xl text-white item-center gap-3  ">
            <h2 className="flex flex-row gap-2"> WPM: <span className="font-bold text-xl text-white item-center">40</span></h2>
            <h2 className="flex flex-row gap-2"> Accurracy: <span className="font-bold text-xl text-red-500 ">94%</span></h2>
            <h2 className=" flex flex-row gap-2"> Time:<span className="font-bold text-xl text-yellow-500 ">0.46</span></h2>
          </div>
          <div className="flex flex-row text-xl text-white gap-1 pl-80  ">
            <h2 className=""> Difficulty:</h2>
            <button className="rounded-xl border-2 border-white w-14 h-8 item-center " > Easy </button>
            <button className="rounded-xl border-2 border-white w-21 h-8" > Medium </button>
            <button className="rounded-xl border-2 border-blue-500 text-blue-500 w-14 h-8" > Hard </button>
          </div>

          <div className="flex flex-row text-xl text-white gap-1 ">
            <h2 className=" item-center ">Mode:</h2>
            <button className="rounded-xl border-2 border-blue-500 text-blue-500 item-center w-25 h-8">Timed(60s)</button>
            <button className="rounded-xl border-2 border-white item-center w-20 h-8 ">Passage</button>
          </div>
        </div>

        <hr className="border-gray-600 border  w-310" />

      </div>

      <div className="text-2xl text-white  flex flex-col w-310 mt-2 ">
        <p className="w-310 item center"> The archeaologic expedition unearthed artifact that <br /> complicated prevailing theories about Bronze Age trade <br /> Network......continue typing 
        my name is  mr Emmanuel i am from abia state learning programming with mr paul</p>
        <hr className="border-gray-600 border   w-310" />
      </div >

      <div className="pt-10 flex flex-row">
        <button className="rounded-xl text-white text-xl item-center bg-gray-900 w-40 h-10 flex flex-row gap-2 pt-1 pl-3"> Restart Test <Image src="images/icon-restart.svg" alt="icon" width={20} height={8} /> </button>
      </div>
    </div>
  )
};