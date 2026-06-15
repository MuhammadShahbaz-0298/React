import React from 'react'
import CarCard from './CarCard';

const Home = () => {

    let fruits = ["Apple", "Banana", "Mango", "Orange", "Strawberry"];
    const cars = [
        {
            id: 1,
            make: "Tesla",
            model: "Model S Plaid",
            year: 2024,
            type: "Electric",
            horsepower: 1020,
            price: 89990,
            imageUrl: "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 2,
            make: "Porsche",
            model: "911 GT3 RS",
            year: 2023,
            type: "Gasoline",
            horsepower: 518,
            price: 241300,
            imageUrl: "https://images.unsplash.com/photo-1705705353037-1246f4810757?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 3,
            make: "BMW",
            model: "M4 Competition",
            year: 2024,
            type: "Gasoline",
            horsepower: 503,
            price: 78100,
            imageUrl: "https://images.unsplash.com/photo-1617531653332-bd46c24f2068?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 4,
            make: "Ford",
            model: "Mustang Mach-E",
            year: 2023,
            type: "Electric",
            horsepower: 480,
            price: 59995,
            imageUrl: "https://images.unsplash.com/photo-1606016159991-dfe4f2746ad5?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 5,
            make: "Audi",
            model: "RS e-tron GT",
            year: 2024,
            type: "Electric",
            horsepower: 637,
            price: 147100,
            imageUrl: "https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 6,
            make: "Chevrolet",
            model: "Corvette Z06",
            year: 2023,
            type: "Gasoline",
            horsepower: 670,
            price: 112700,
            imageUrl: "https://images.unsplash.com/photo-1619330193132-7204961c02bf?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 7,
            make: "Toyota",
            model: "GR Supra",
            year: 2024,
            type: "Gasoline",
            horsepower: 382,
            price: 56500,
            imageUrl: "https://images.unsplash.com/photo-1669814421160-c44a2c174f1b?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 8,
            make: "Mercedes-Benz",
            model: "AMG GT Black Series",
            year: 2021,
            type: "Gasoline",
            horsepower: 720,
            price: 325000,
            imageUrl: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 9,
            make: "Rivian",
            model: "R1S",
            year: 2024,
            type: "Electric",
            horsepower: 835,
            price: 84000,
            imageUrl: "https://images.unsplash.com/photo-1681232822161-0ee83fbf5069?auto=format&fit=crop&q=80&w=800"
        },
        {
            id: 10,
            make: "Ferrari",
            model: "SF90 Stradale",
            year: 2023,
            type: "Hybrid",
            horsepower: 986,
            price: 524000,
            imageUrl: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?auto=format&fit=crop&q=80&w=800"
        }
    ];

    return (
        <div>
            <h1 className='text-5xl underline text-center mt-5'>FRUITS</h1>
            <ul>
                {/* {fruits.forEach((f) => {
                   return <li>{f}</li>
                })} */}

                {/* {fruits.map((f , index)=>{
    return <li key={index}>{f}</li>
})} */}

            </ul>

            {cars.map((car , index) => {
                return (
                    <CarCard 
                    horsepower={car.horsepower} 
                    image={car.imageUrl} 
                    make={car.make} 
                    model={car.model} 
                    type={car.type}
                    year={car.year}
                    key={index}
                    />
                )

            })}



        </div>
    )
}

export default Home
