"use client";

import { useState } from "react";
import {
    Drawer,
    Slider,
    Rating,
    Button,
    IconButton,
} from "@mui/material";
import { FilterList, Close } from "@mui/icons-material";

export default function Filter({ filter }: { filter: Function }) {
    const [openFilter, setOpenFilter] = useState(false);
    const [price, setPrice] = useState([0, 10000]);
    const [rating, setRating] = useState(1);

    return (
        <>
            <Button onClick={() => setOpenFilter(true)} startIcon={<FilterList />}>
                Filter
            </Button>
            <Drawer anchor="right" open={openFilter} onClose={() => setOpenFilter(false)} className="border-[2px]">
                <div className="flex h-full w-[320px] flex-col p-5">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-semibold">Filters</h2>
                        <IconButton onClick={() => setOpenFilter(false)}>
                            <Close />
                        </IconButton>
                    </div>
                    <h3 className="font-medium mb-2">Price Range</h3>
                    <div className="flex justify-between text-sm">
                        <span>${price[0]}</span>
                        <span>${price[1]}</span>
                    </div>
                    <Slider
                        value={price}
                        onChange={(e, value) => setPrice(value)}
                        min={0}
                        max={10000}
                        step={100}
                    />
                    <hr className="my-5" />
                    <h3 className="font-medium mb-3">Rating</h3>
                    {[5, 4, 3, 2, 1].map((r) => (
                        <div key={r} className="flex items-center gap-2 mb-2">
                            <input
                                type="radio"
                                checked={rating === r}
                                onChange={() => setRating(r)}
                            />
                            <Rating value={r} readOnly size="small" />
                            <span className="text-sm">{r} & above</span>
                        </div>
                    ))}
                    <hr className="my-5" />
                </div>
                <Button onClick={() => {
                    setOpenFilter(false);
                    filter(price, rating)
                }
                } className="bg-gray-600">
                    Submit
                </Button>
            </Drawer>
        </>
    );
}
