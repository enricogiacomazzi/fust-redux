// import {createReducer} from '@reduxjs/toolkit';
// import { awayAction, homeAction, resetAction } from './scoreActions';

// const INITIAL_STATE = {home: 5, away: 3};

// export const score = createReducer(INITIAL_STATE, builder => 
//     builder.addCase(homeAction, (state, action) => {
//         state.home++;
//     }).addCase(awayAction, (state, action) => {
//         state.away++;
//     }).addCase(resetAction, (state) => {
//         state.home = 0;
//         state.away = 0;
//     })
// );