import React,{useState} from "react";
import HomeComp1 from "./HomeComp1";
import FlashSales from "./FlashSales";
import BestSellingProducts from "./BestSellingProducts";
import DealSection from "./DealSection";
import ExploreProducts from "./ExploreProducts";
import FeaturedSection from "./FeaturedSection";
import ForCard from "./ForCard";

const MainHomeFiles = ({ cart, setCart, like, setLike }) => {
  const [filterItems, setFilterItems] = useState([]);
  return (
    <>
      <HomeComp1  cart={cart} setCart={setCart} like={like} setLike={setLike} setFilterItems={setFilterItems}/>
      <FlashSales cart={cart} setCart={setCart} like={like} setLike={setLike} />
      <BestSellingProducts
        cart={cart}
        setCart={setCart}
        like={like}
        setLike={setLike}
      />
      <DealSection
        cart={cart}
        setCart={setCart}
        like={like}
        setLike={setLike}
      />
       <ForCard
      cart={cart}
      setCart={setCart}
      like={like}
      setLike={setLike}
      />
      <ExploreProducts
        cart={cart}
        setCart={setCart}
        like={like}
        setLike={setLike}
      />
      <FeaturedSection
        cart={cart}
        setCart={setCart}
        like={like}
        setLike={setLike}
      />
     
    </>
  );
};

export default MainHomeFiles;
