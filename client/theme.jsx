import { createTheme } from '@mui/material/styles'
import { pink } from '@mui/material/colors'

const theme = createTheme({
    palette: {
        mode: 'light',
        primary: {
            // light: '#5c67a3',
            light: 'rgb(71, 204, 71)',
            // main: '#3f4771',
            // main: 'rgb(34, 161, 34)',
            main: 'rgb(202, 202, 202)',
            // main: 'rgb(71, 204, 71)',
            // dark: '#2e355b',
            dark: 'rgb(18, 126, 18)',
            contrastText: '#fff',
        },
        secondary: {
            light: '#ff79b0',
            main: '#ff4081',
            dark: '#c60055',
            contractText: '#000',
        },
    },
    typography: {

    },
    custom: {
        openTitle: '#3f4771',
        protectedTitle: pink[400],
    },
})

export default theme

// import { createTheme } from '@material-ui/core/styles' 
// import { pink } from '@material-ui/core/colors'
// const theme = createTheme({ 
// typography: {
// useNextVariants: true, 
// },
// palette: {
// primary: {
// light: '#5c67a3', 
// main: '#3f4771', 
// dark: '#2e355b', 
// contrastText: '#fff',
// },
// secondary: {
// light: '#ff79b0', 
// main: '#ff4081', 
// dark: '#c60055', 
// contrastText: '#000',
// },
// openTitle: '#3f4771', 
// protectedTitle: pink['400'], 
// type: 'light'
// } 
// })
// export default theme

