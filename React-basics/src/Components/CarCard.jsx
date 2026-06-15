import React from 'react'

const CarCard = ({ image, type, make, horsepower , year , model}) => {
    return (
        <>
            <div className="max-w-sm rounded-2xl overflow-hidden shadow-lg bg-white border border-gray-100 transition-all duration-300 hover:shadow-2xl hover:-translate-y-1">
                <div className="relative h-48 w-full overflow-hidden bg-gray-200">
                    <img
                        className="w-full h-full object-cover"
                        src={image}
                        alt="Tesla Model S Plaid"
                    />
                    <span className="absolute top-3 right-3 bg-emerald-500 text-white text-xs font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider shadow-sm">
                        {type}
                    </span>
                </div>
                <div className="p-5">
                    <div className="flex justify-between items-center mb-1">
                        <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                            {make}
                        </span>
                        <span className="text-sm font-semibold text-gray-500">{year}</span>
                    </div>
                    <h3 className="text-xl font-bold text-gray-800 mb-4">{model}</h3>
                    <div className="grid grid-cols-2 gap-4 py-3 border-t border-b border-gray-150 mb-4">
                        <div className="flex flex-col">
                            <span className="text-xs text-gray-400 font-medium uppercase">
                                Performance
                            </span>
                            <span className="text-sm font-semibold text-gray-700"> {horsepower}</span>
                        </div>
                        <button className="bg-gray-900 hover:bg-gray-800 text-white font-medium text-sm py-2.5 px-4 rounded-xl transition-colors duration-200 shadow-md">
                            View Details
                        </button>
                    </div>
                </div>
            </div>
        </>
    )
}

export default CarCard
1,020