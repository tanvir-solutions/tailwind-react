import { use } from "react";
import Prisingcard from "./prisingcard";
import Daisyprisin from "../Daisyprising/Daisyprisin";

const Prising = ({ prisingPromise }) => {
  const prisingData = use(prisingPromise);
  console.log(prisingData);

  return (
    <div>
      <h1 className="text-5xl">Get Our Menber ship</h1>
      <div className="grid md:grid-cols-3 gap-8">
        {/* {
            prisingData.map(prising=><Prisingcard key={prising.id} prising ={prising}></Prisingcard>)
        } */}
        {
            prisingData.map(prising=> <Daisyprisin
            key={prising}
            prising={prising}
            >
            </Daisyprisin>)
        }
      </div>
    </div>
  );
};

export default Prising;