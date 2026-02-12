import React from 'react';
import { Routes, Route } from 'react-router-dom';

import Home from '../pages/Home';
import About from '../pages/About';
import Community from '../pages/Community';
import Resources from '../pages/Resources';
import Contact from '../pages/Contact';
import Donate from '../pages/Donate';
import Alumni from '../pages/Alumni';
import ApplyAlumni from '../pages/ApplyAlumni';
import AlumniStories from '../pages/AlumniStories';
import News from '../pages/News';
import Students from '../pages/Students';
import CareerCenter from '../pages/CareerCenter';
import Partners from '../pages/Partners';
import Survey from '../pages/Survey';
import FindAlumni from '../pages/FindAlumni';
import Register from '../admin/Register';
import AlumniDetails from '../pages/AlumniDetails';
import RegisterMentor from '../admin/RegisterMentor';
import FindMentor from '../admin/FindMentor';
import MentorsList from '../admin/MentorsList';
import SuccessStories from '../pages/SuccessStories';
import Profile from '../pages/Profile';


const Router = () => (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/about" element={<About />} />
    <Route path="/community" element={<Community />} />
    <Route path="/resources" element={<Resources />} />
    <Route path="/contact" element={<Contact />} />
    <Route path="/donate" element={<Donate />} />
    <Route path="/alumni" element={<Alumni />} />
    <Route path="/apply-alumni" element={<ApplyAlumni />} />
    <Route path="/alumni-stories" element={<AlumniStories />} />
    <Route path="/news" element={<News />} />
    <Route path="/students" element={<Students />} />
    <Route path="/alumni" element={<Alumni />} />
    <Route path="/career" element={<CareerCenter />} />
    <Route path="/partners" element={<Partners />} />
    <Route path="/survey" element={<Survey />} />
    <Route path="/find-alumni" element={<FindAlumni />} />
    <Route path="/register" element={<Register />} />
    <Route path="/alumni-details" element={<AlumniDetails />} />
    <Route path="/register-mentor" element={<RegisterMentor />} />
    <Route path="/find-mentor" element={<FindMentor />} />
    <Route path="/mentors-list" element={<MentorsList />} />
    <Route path="/success-stories" element={<SuccessStories />} />
    <Route path="/profile" element={<Profile />} />
  </Routes>
);

export default Router;
