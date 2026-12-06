import React from 'react'
import { Route, Routes } from 'react-router-dom'
import Home from './components/Home'
import About from './src/about'
import Project from './src/project'
import Education from './src/education'
import Service from './src/service'
import Contact from './src/contact'
import ContactForm from './contact/ContactForm.jsx'
import Layout from './components/Layout'
import Users from "./user/Users.jsx";
import Signup from "./user/Signup.jsx";
import Signin from "./lib/Signin.jsx";
import Profile from "./user/Profile.jsx";
import PrivateRoute from "./lib/PrivateRoute.jsx";
import EditProfile from "./user/EditProfile.jsx";

import Projects from "./project/Projects.jsx";
import MyProjects from "./project/MyProjects.jsx";
import NewProject from "./project/NewProject.jsx";
import EditProject from "./project/EditProject.jsx";

import Qualifications from "./qualification/Qualifications.jsx";
import MyQualifications from "./qualification/MyQualifications.jsx";
import NewQualification from "./qualification/NewQualification.jsx";
import EditQualification from "./qualification/EditQualification.jsx";
import Services from "./service/Services.jsx";
import MyServices from "./service/MyServices.jsx";
import NewService from "./service/NewService.jsx";
import EditService from "./service/EditService.jsx";

import Menu from "./components/Menu";

const MainRouter = () => {
    return (<div>
        <Layout />
        <Menu />
        <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/users" element={<Users />} />
            <Route path="/qualifications/all" element={<Qualifications />} />
            <Route exact path="/about" element={<About />} />
            {/* <Route exact path="/project" element={<Project />} /> */}
            <Route exact path="/projects/all" element={<Projects />} />
            {/* <Route exact path="/education" element={<Education />} /> */}
            <Route exact path="/educations/all" element={<Education />} />
            {/* <Route exact path="/service" element={<Service />} /> */}
            <Route exact path="/services/all" element={<Services />} />
            {/* <Route exact path="/contact" element={<Contact />} /> */}
            <Route exact path="/contact" element={<ContactForm />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/signin" element={<Signin />} />
            <Route
                path="/user/edit/:userId"
                element={
                    <PrivateRoute>
                        <EditProfile />
                    </PrivateRoute>
                }
            />
            <Route path="/user/:userId" element={<Profile />} />
            
            <Route
                path="/editor/projects"
                element={
                    <PrivateRoute>
                        <MyProjects />
                    </PrivateRoute>
                }
            />
            <Route
                path="/editor/project/new"
                element={
                    <PrivateRoute>
                        <NewProject />
                    </PrivateRoute>
                }
            />
            <Route
                path="/editor/project/edit/:projectId"
                element={
                    <PrivateRoute>
                        <EditProject />
                    </PrivateRoute>
                }
            />
            
            <Route
                path="/editor/qualifications"
                element={
                    <PrivateRoute>
                        <MyQualifications />
                    </PrivateRoute>
                }
            />
            <Route
                path="/editor/qualification/new"
                element={
                    <PrivateRoute>
                        <NewQualification />
                    </PrivateRoute>
                }
            />
            <Route
                path="/editor/qualification/edit/:qualificationId"
                element={
                    <PrivateRoute>
                        <EditQualification />
                    </PrivateRoute>
                }
            />
            <Route
                path="/editor/services"
                element={
                    <PrivateRoute>
                        <MyServices />
                    </PrivateRoute>
                }
            />
            <Route
                path="/editor/service/new"
                element={
                    <PrivateRoute>
                        <NewService />
                    </PrivateRoute>
                }
            />
            <Route
                path="/editor/service/edit/:serviceId"
                element={
                    <PrivateRoute>
                        <EditService />
                    </PrivateRoute>
                }
            />
        </Routes>
    </div>);
}
export default MainRouter;

// import React from "react";
// import { Route, Routes } from "react-router-dom";
// import Home from "./core/Home";
// import Users from "./user/Users.jsx";
// import Signup from "./user/Signup.jsx";
// import Signin from "./lib/Signin.jsx";
// import Profile from "./user/Profile.jsx";
// import PrivateRoute from "./lib/PrivateRoute.jsx";
// import EditProfile from "./user/EditProfile.jsx";
// import MyShops from "./shop/MyShops";
// import NewShop from "./shop/NewShop";
// import EditShop from "./shop/EditShop";
// import NewProduct from "./product/NewProduct";
// import EditProduct from "./product/EditProduct";
// import Menu from "./core/Menu";
// function MainRouter() {
//   return (
//     <div>
//       <Menu />

//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/users" element={<Users />} />
//         <Route path="/signup" element={<Signup />} />
//         <Route path="/signin" element={<Signin />} />
//         <Route
//           path="/user/edit/:userId"
//           element={
//             <PrivateRoute>
//               <EditProfile />
//             </PrivateRoute>
//           }
//         />
//         <Route path="/user/:userId" element={<Profile />} />
//         <Route
//           path="/seller/shops"
//           element={
//             <PrivateRoute>
//               <MyShops />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/seller/shop/new"
//           element={
//             <PrivateRoute>
//               <NewShop />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/seller/shop/edit/:shopId"
//           element={
//             <PrivateRoute>
//               <EditShop />
//             </PrivateRoute>
//           }
//         />
//         <Route
//           path="/seller/:shopId/products/new"
//           element={
//             <PrivateRoute>
//               <NewProduct />
//             </PrivateRoute>
//           }
//           component={NewProduct}
//         />
//         <Route
//           path="/seller/:shopId/:productId/edit"
//           element={
//             <PrivateRoute>
//               <EditProduct />
//             </PrivateRoute>
//           }
//         />
//       </Routes>
//     </div>
//   );
// }

// export default MainRouter;


