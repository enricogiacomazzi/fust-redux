import { createSlice } from "@reduxjs/toolkit";

const INITIAL_STATE = {home: 5, away: 3};

export const scoreSlice = createSlice({
    name: 'score',
    initialState: INITIAL_STATE,
    reducers: {
        home: s => {
            s.home++;
        },
        away: s => {
            s.away++;
        },
        reset: s => {
            s.home = 0;
            s.away = 0;
        }
    },
    selectors: {
        getScore: s => s,
        getHome: s => s.home,
        getAway: s => s.away
    }
});

