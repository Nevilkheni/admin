// "use client";
// import { useState, useEffect } from "react";
// import { Switch } from "@headlessui/react";
// import { FaRegEdit } from "react-icons/fa";
// import { RiDeleteBin6Line } from "react-icons/ri";
// import { HiMiniMagnifyingGlassPlus } from "react-icons/hi2";
// import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
// import PaginationComponent from "@/app/components/PaginationComponent";
// import { MdKeyboardArrowDown } from "react-icons/md";
// import UpdateProductButton from "@/app/(marketing)/components/Update Products";
// import DeleteProduct from "@/app/(marketing)/components/deleteproduct";
// import productData from "@/app/data/productmenu.json";

// export default function Tableproduct({
//   currentProducts,
//   selectedProducts,
//   setSelectedProducts,
// }) {
//   const [editOpen, setEditOpen] = useState(false);
//   const [editingProduct, setEditingProduct] = useState(null);
//   const [tooltipIndex, setTooltipIndex] = useState(null);
//   const [openCategory, setOpenCategory] = useState(false);
//   const [openPrice, setOpenPrice] = useState(false);
//   const [selectedCategory, setSelectedCategory] = useState("Category");
//   const [selectedPrice, setSelectedPrice] = useState("Price");

//   const categories = [
//     "Category",
//     "All",
//     "Boopathi",
//     "Baby Food",
//     "Rui",
//     "Tuna",
//     "Beef",
//     "Fish",
//     "Meat",
//     "Fish & Meat",
//     "Orange",
//     "Apple",
//   ];

//   const sortOptions = [
//     "Low to High",
//     "High to Low",
//     "Published",
//     "Unpublished",
//     "Status - Selling",
//     "Status - Out of Stock",
//     "Date Added (Asc)",
//     "Date Added (Desc)",
//     "Date Updated (Asc)",
//     "Date Updated (Desc)",
//   ];

//   const initialProducts = currentProducts?.length ? currentProducts : productData;

//   const [publishedState, setPublishedState] = useState(
//     initialProducts.map((p) => p.published)
//   );

//   useEffect(() => {
//     if (currentProducts?.length) {
//       setPublishedState(currentProducts.map((p) => p.published));
//     }
//   }, [currentProducts]);

//   const togglePublished = (index) => {
//     const newState = [...publishedState];
//     newState[index] = !newState[index];
//     setPublishedState(newState);
//   };

//   const [search, setSearch] = useState("");
//   const filteredProducts = initialProducts.filter((p) =>
//     p.name.toLowerCase().includes(search.toLowerCase())
//   );

//   const sortedProducts = [...filteredProducts].sort((a, b) => {
//     switch (selectedPrice) {
//       case "Low to High":
//         return a.price - b.price;
//       case "High to Low":
//         return b.price - a.price;
//       case "Published":
//         return (b.published === true) - (a.published === true);
//       case "Unpublished":
//         return (a.published === true) - (b.published === true);
//       case "Status - Selling":
//         return a.status === "Selling" ? -1 : 1;
//       case "Status - Out of Stock":
//         return a.status === "Out of Stock" ? -1 : 1;
//       case "Date Added (Asc)":
//         return a.id - b.id;
//       case "Date Added (Desc)":
//         return b.id - a.id;
//       default:
//         return 0;
//     }
//   });

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;
//   const totalPages = Math.ceil(sortedProducts.length / itemsPerPage);
//   const paginatedProducts = sortedProducts.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const getPageNumbers = (currentPage, totalPages) => {
//     const pages = [];
//     if (totalPages <= 3) {
//       for (let i = 1; i <= totalPages; i++) pages.push(i);
//       return pages;
//     }
//     pages.push(1);
//     let start = Math.max(2, currentPage - 1);
//     let end = Math.min(totalPages - 1, currentPage + 1);
//     if (start > 2) pages.push("...");
//     for (let i = start; i <= end; i++) pages.push(i);
//     if (end < totalPages - 1) pages.push("...");
//     pages.push(totalPages);
//     return pages;
//   };

//   const handleSelectAll = (e) => {
//     if (e.target.checked) {
//       const allIds = paginatedProducts.map((p) => p.id);
//       setSelectedProducts(allIds);
//     } else {
//       setSelectedProducts([]);
//     }
//   };

//   const handleSelectRow = (id) => {
//     setSelectedProducts((prev) =>
//       prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
//     );
//   };

//   return (
//     <div className="bg-white rounded-b-md">
//       <div className="rounded-t-lg p-5 flex flex-col gap-4 items-center xl:flex-row">
//         <div className="border border-gray-200 flex text-sm rounded-md w-full">
//           <input
//             type="text"
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setCurrentPage(1);
//             }}
//             placeholder="Search Product"
//             className="outline-none text-sm p-2.5 w-full"
//           />
//           <MagnifyingGlassIcon className="w-3.5 h-3.5 mx-2 my-auto text-gray-400" />
//         </div>

//         <div className="relative w-full">
//           <button
//             onClick={() => {
//               setOpenCategory(!openCategory);
//               setOpenPrice(false);
//             }}
//             className="border border-gray-200 p-2.5 text-sm rounded-md w-full flex justify-between items-center bg-white cursor-pointer"
//           >
//             {selectedCategory}
//             <MdKeyboardArrowDown
//               className={`text-gray-500 transition-transform duration-200 ${
//                 openCategory ? "rotate-180" : ""
//               }`}
//             />
//           </button>
//           {openCategory && (
//             <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md">
//               {categories.map((item) => (
//                 <div
//                   key={item}
//                   onClick={() => {
//                     setSelectedCategory(item);
//                     setOpenCategory(false);
//                   }}
//                   className={`px-6 py-1 rounded-md m-1 text-sm cursor-pointer hover:bg-gray-100 ${
//                     selectedCategory === item ? "bg-gray-50 font-medium" : ""
//                   }`}
//                 >
//                   {item}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="relative w-full">
//           <button
//             onClick={() => {
//               setOpenPrice(!openPrice);
//               setOpenCategory(false);
//             }}
//             className="border border-gray-200 p-2.5 text-sm rounded-md w-full flex justify-between items-center bg-white cursor-pointer"
//           >
//             {selectedPrice}
//             <MdKeyboardArrowDown
//               className={`text-gray-500 transition-transform duration-200 ${
//                 openPrice ? "rotate-180" : ""
//               }`}
//             />
//           </button>
//           {openPrice && (
//             <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md">
//               {sortOptions.map((item) => (
//                 <div
//                   key={item}
//                   onClick={() => {
//                     setSelectedPrice(item);
//                     setOpenPrice(false);
//                   }}
//                   className={`px-6 py-1 rounded-md m-1 text-sm cursor-pointer hover:bg-gray-100 ${
//                     selectedPrice === item ? "bg-gray-50 font-medium" : ""
//                   }`}
//                 >
//                   {item}
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>

//         <div className="flex gap-2 xl:max-w-[160px] w-full">
//           <button className="bg-green-500 cursor-pointer w-full text-white xl:px-4 py-2 text-sm rounded-md hover:bg-green-600 transition">
//             Filter
//           </button>
//           <button
//             onClick={() => {
//               setSearch("");
//               setSelectedCategory("Category");
//               setSelectedPrice("Price");
//               setOpenCategory(false);
//               setOpenPrice(false);
//             }}
//             className="border-0.5 cursor-pointer bg-gray-100 border w-full border-gray-200 xl:px-4 py-2 rounded-md hover:bg-white text-sm transition"
//           >
//             Reset
//           </button>
//         </div>
//       </div>

//       <div className="mx-5 mb-5 border border-gray-200 rounded-md">
//         <table className="w-full text-left">
//           <thead>
//             <tr className="bg-[#f3f4f6] text-xs text-black">
//               <th className="p-3">
//                 <input
//                   type="checkbox"
//                   checked={
//                     selectedProducts.length === paginatedProducts.length &&
//                     paginatedProducts.length > 0
//                   }
//                   onChange={handleSelectAll}
//                 />
//               </th>
//               <th className="p-2">PRODUCT NAME</th>
//               <th className="p-2">CATEGORY</th>
//               <th className="p-2">PRICE</th>
//               <th className="p-2">SALE PRICE</th>
//               <th className="p-2">STOCK</th>
//               <th className="p-2">STATUS</th>
//               <th className="p-2">VIEW</th>
//               <th className="p-2">PUBLISHED</th>
//               <th className="p-2">ACTIONS</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paginatedProducts.map((p, index) => (
//               <tr
//                 key={p.id}
//                 className="border-t border-gray-200 text-sm hover:bg-gray-50 transition-colors"
//               >
//                 <td className="px-3 ">
//                   <input
//                     type="checkbox"
//                     checked={selectedProducts.includes(p.id)}
//                     onChange={() => handleSelectRow(p.id)}
//                   />
//                 </td>
//                 <td className="px-4 py-1 flex gap-3 items-center">
//                   <img
//                     src={p.img}
//                     className="w-8 h-8 bg-gray-50 rounded-full object-cover"
//                   />
//                   <span>{p.name}</span>
//                 </td>
//                 <td className="px-2 py-0">{p.category}</td>
//                 <td className="px-2 font-bold">${p.price.toFixed(2)}</td>
//                 <td className="px-2 font-bold">${p.salePrice.toFixed(2)}</td>
//                 <td className="px-2">{p.stock.toLocaleString()}</td>
//                 <td className="px-2 min-w-[80px]">
//                   <span
//                     className={`px-2 py-1 rounded-md font-light text-xs ${
//                       p.status === "Selling"
//                         ? "bg-[#14b8a6] px-2 text-white"
//                         : "border border-black text-black"
//                     }`}
//                   >
//                     {p.status}
//                   </span>
//                 </td>
//                 <td className="px-4 relative">
//                   <button
//                     className="text-gray-400 text-lg cursor-pointer hover:text-green-600 transition-colors"
//                     onMouseEnter={() => setTooltipIndex(`view-${p.id}`)}
//                     onMouseLeave={() => setTooltipIndex(null)}
//                   >
//                     <HiMiniMagnifyingGlassPlus />
//                   </button>
//                   {tooltipIndex === `view-${p.id}` && (
//                     <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 px-3 py-2 text-sm bg-[#119166] text-white rounded-md shadow-lg whitespace-nowrap z-50">
//                       View
//                       <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#119166]"></div>
//                     </div>
//                   )}
//                 </td>

//                 <td className="px-2 text-center">
//                   <Switch.Group as="div">
//                     <Switch
//                       checked={
//                         publishedState[index + (currentPage - 1) * itemsPerPage]
//                       }
//                       onChange={() =>
//                         togglePublished(
//                           index + (currentPage - 1) * itemsPerPage
//                         )
//                       }
//                       className={`${
//                         publishedState[index + (currentPage - 1) * itemsPerPage]
//                           ? "bg-[#2f855a]"
//                           : "bg-red-700"
//                       } inline-flex h-3.5 w-7 items-center rounded-full transition-colors`}
//                     >
//                       <span
//                         className={`${
//                           publishedState[
//                             index + (currentPage - 1) * itemsPerPage
//                           ]
//                             ? "translate-x-4"
//                             : "translate-x-0"
//                         } inline-block w-3.5 h-3.5 relative bg-white rounded-full border border-black shadow-sm transform transition-transform`}
//                       />
//                     </Switch>
//                   </Switch.Group>
//                 </td>

//                 <td className="flex text-gray-400 items-center h-full w-full text-xl">
//                   <button
//                     className="my-auto p-2 hover:text-green-600"
//                     onClick={() => {
//                       setEditingProduct(p);
//                       setEditOpen(true);
//                     }}
//                   >
//                     <FaRegEdit />
//                   </button>
//                   <DeleteProduct
//                     trigger={
//                       <button className="my-auto p-2 hover:text-red-500">
//                         <RiDeleteBin6Line />
//                       </button>
//                     }
//                     onConfirm={() => {
//                       console.log("Deleted:", p.name);
//                     }}
//                   />
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>

//         <UpdateProductButton
//           open={editOpen}
//           setOpen={setEditOpen}
//           product={editingProduct}
//         />
//       </div>

//     <PaginationComponent
//   currentPage={currentPage}
//   totalPages={totalPages}
//   setCurrentPage={setCurrentPage}
//   getPageNumbers={getPageNumbers} 
// />
//     </div>
//   );
// }


"use client";
import { useState, useEffect } from "react";
import { Switch } from "@headlessui/react";
import { FaRegEdit } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { HiMiniMagnifyingGlassPlus } from "react-icons/hi2";
import { MagnifyingGlassIcon } from "@heroicons/react/24/outline";
import PaginationComponent from "@/app/components/PaginationComponent";
import { MdKeyboardArrowDown } from "react-icons/md";
import UpdateProductButton from "@/app/(marketing)/components/Update Products";
import DeleteProduct from "@/app/(marketing)/components/deleteproduct";
import productData from "@/app/data/productmenu.json";

export default function Tableproduct() {
  const [editOpen, setEditOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [tooltipIndex, setTooltipIndex] = useState(null);
  const [openCategory, setOpenCategory] = useState(false);
  const [openPrice, setOpenPrice] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("Category");
  const [selectedPrice, setSelectedPrice] = useState("Price");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedProducts, setSelectedProducts] = useState([]);

  const categories = ["Category","All","Boopathi","Baby Food","Rui","Tuna","Beef","Fish","Meat","Fish & Meat","Orange","Apple"];
  const sortOptions = ["Low to High","High to Low","Published","Unpublished","Status - Selling","Status - Out of Stock","Date Added (Asc)","Date Added (Desc)","Date Updated (Asc)","Date Updated (Desc)"];

  // Ensure productData always exists
  const initialProducts = productData || [];

  const [publishedState, setPublishedState] = useState(initialProducts.map((p) => p.published));

  useEffect(() => {
    setPublishedState(initialProducts.map((p) => p.published));
  }, []);

  const togglePublished = (index) => {
    const newState = [...publishedState];
    newState[index] = !newState[index];
    setPublishedState(newState);
  };

  // Filtered and sorted products
  const filteredProducts = initialProducts.filter((p) =>
    p.name?.toLowerCase().includes(search.toLowerCase())
  );

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (selectedPrice) {
      case "Low to High": return a.price - b.price;
      case "High to Low": return b.price - a.price;
      case "Published": return (b.published === true) - (a.published === true);
      case "Unpublished": return (a.published === true) - (b.published === true);
      case "Status - Selling": return a.status === "Selling" ? -1 : 1;
      case "Status - Out of Stock": return a.status === "Out of Stock" ? -1 : 1;
      case "Date Added (Asc)": return a.id - b.id;
      case "Date Added (Desc)": return b.id - a.id;
      default: return 0;
    }
  });

  const itemsPerPage = 10;
  const totalPages = Math.ceil(sortedProducts.length / itemsPerPage) || 1;
  const paginatedProducts = sortedProducts.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  const handleSelectAll = (e) => {
    if (e.target.checked) setSelectedProducts(paginatedProducts.map((p) => p.id));
    else setSelectedProducts([]);
  };

  const handleSelectRow = (id) => {
    setSelectedProducts((prev) => prev.includes(id) ? prev.filter(pid => pid !== id) : [...prev, id]);
  };

  return (
    <div className="bg-white rounded-b-md">
      {/* Search & Filters */}
      <div className="rounded-t-lg p-5 flex flex-col gap-4 items-center xl:flex-row">
        <div className="border border-gray-200 flex text-sm rounded-md w-full">
          <input
            type="text"
            value={search}
            onChange={(e) => { setSearch(e.target.value); setCurrentPage(1); }}
            placeholder="Search Product"
            className="outline-none text-sm p-2.5 w-full"
          />
          <MagnifyingGlassIcon className="w-3.5 h-3.5 mx-2 my-auto text-gray-400" />
        </div>

        {/* Category Filter */}
        <div className="relative w-full">
          <button
            onClick={() => { setOpenCategory(!openCategory); setOpenPrice(false); }}
            className="border border-gray-200 p-2.5 text-sm rounded-md w-full flex justify-between items-center bg-white cursor-pointer"
          >
            {selectedCategory}
            <MdKeyboardArrowDown className={`text-gray-500 transition-transform duration-200 ${openCategory ? "rotate-180" : ""}`} />
          </button>
          {openCategory && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md">
              {categories.map((item) => (
                <div
                  key={item}
                  onClick={() => { setSelectedCategory(item); setOpenCategory(false); }}
                  className={`px-6 py-1 rounded-md m-1 text-sm cursor-pointer hover:bg-gray-100 ${selectedCategory === item ? "bg-gray-50 font-medium" : ""}`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Price Sort */}
        <div className="relative w-full">
          <button
            onClick={() => { setOpenPrice(!openPrice); setOpenCategory(false); }}
            className="border border-gray-200 p-2.5 text-sm rounded-md w-full flex justify-between items-center bg-white cursor-pointer"
          >
            {selectedPrice}
            <MdKeyboardArrowDown className={`text-gray-500 transition-transform duration-200 ${openPrice ? "rotate-180" : ""}`} />
          </button>
          {openPrice && (
            <div className="absolute z-50 mt-1 w-full bg-white border border-gray-200 rounded-md">
              {sortOptions.map((item) => (
                <div
                  key={item}
                  onClick={() => { setSelectedPrice(item); setOpenPrice(false); }}
                  className={`px-6 py-1 rounded-md m-1 text-sm cursor-pointer hover:bg-gray-100 ${selectedPrice === item ? "bg-gray-50 font-medium" : ""}`}
                >
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Table */}
      <div className="mx-5 mb-5 border border-gray-200 rounded-md overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-[#f3f4f6] text-xs text-black">
              <th className="p-3">
                <input
                  type="checkbox"
                  checked={selectedProducts.length === paginatedProducts.length && paginatedProducts.length > 0}
                  onChange={handleSelectAll}
                />
              </th>
              <th className="p-2">PRODUCT NAME</th>
              <th className="p-2">CATEGORY</th>
              <th className="p-2">PRICE</th>
              <th className="p-2">SALE PRICE</th>
              <th className="p-2">STOCK</th>
              <th className="p-2">STATUS</th>
              <th className="p-2">VIEW</th>
              <th className="p-2">PUBLISHED</th>
              <th className="p-2">ACTIONS</th>
            </tr>
          </thead>
          <tbody>
            {paginatedProducts.map((p, index) => (
              <tr key={p.id} className="border-t border-gray-200 text-sm hover:bg-gray-50 transition-colors">
                <td className="px-3">
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(p.id)}
                    onChange={() => handleSelectRow(p.id)}
                  />
                </td>
                <td className="px-4 py-1 flex gap-3 items-center">
                  <img src={p.img} className="w-8 h-8 bg-gray-50 rounded-full object-cover" />
                  <span>{p.name}</span>
                </td>
                <td className="px-2 py-0">{p.category}</td>
                <td className="px-2 font-bold">${p.price?.toFixed(2)}</td>
                <td className="px-2 font-bold">${p.salePrice?.toFixed(2)}</td>
                <td className="px-2">{p.stock?.toLocaleString()}</td>
                <td className="px-2 min-w-[80px]">
                  <span className={`px-2 py-1 rounded-md font-light text-xs ${p.status === "Selling" ? "bg-[#14b8a6] text-white" : "border border-black text-black"}`}>
                    {p.status}
                  </span>
                </td>
                <td className="px-4 relative">
                  <button
                    className="text-gray-400 text-lg cursor-pointer hover:text-green-600 transition-colors"
                    onMouseEnter={() => setTooltipIndex(`view-${p.id}`)}
                    onMouseLeave={() => setTooltipIndex(null)}
                  >
                    <HiMiniMagnifyingGlassPlus />
                  </button>
                  {tooltipIndex === `view-${p.id}` && (
                    <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 px-3 py-2 text-sm bg-[#119166] text-white rounded-md shadow-lg whitespace-nowrap z-50">
                      View
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-l-transparent border-r-transparent border-t-[#119166]"></div>
                    </div>
                  )}
                </td>
                <td className="px-2 text-center">
                  <Switch.Group as="div">
                    <Switch
                      checked={publishedState[index + (currentPage - 1) * itemsPerPage]}
                      onChange={() => togglePublished(index + (currentPage - 1) * itemsPerPage)}
                      className={`${publishedState[index + (currentPage - 1) * itemsPerPage] ? "bg-[#2f855a]" : "bg-red-700"} inline-flex h-3.5 w-7 items-center rounded-full transition-colors`}
                    >
                      <span className={`${publishedState[index + (currentPage - 1) * itemsPerPage] ? "translate-x-4" : "translate-x-0"} inline-block w-3.5 h-3.5 relative bg-white rounded-full border border-black shadow-sm transform transition-transform`} />
                    </Switch>
                  </Switch.Group>
                </td>
                <td className="flex text-gray-400 items-center h-full w-full text-xl">
                  <button className="my-auto p-2 hover:text-green-600" onClick={() => { setEditingProduct(p); setEditOpen(true); }}>
                    <FaRegEdit />
                  </button>
                  <DeleteProduct
                    trigger={<button className="my-auto p-2 hover:text-red-500"><RiDeleteBin6Line /></button>}
                    onConfirm={() => console.log("Deleted:", p.name)}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <UpdateProductButton open={editOpen} setOpen={setEditOpen} product={editingProduct} />
      </div>

      {/* Pagination */}
      <PaginationComponent
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
