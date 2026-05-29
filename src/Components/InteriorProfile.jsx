import React, { useEffect, useRef } from "react";
import { motion, useInView, useAnimation } from "framer-motion";
import { 
  Shield, 
  Clock, 
  HeartHandshake, 
  Sparkles, 
  ArrowRight,
  CheckCircle,
  Award,
  Users,
  Star
} from "lucide-react";

const InteriorProfile = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.3 });
  const controls = useAnimation();

  useEffect(() => {
    if (isInView) {
      controls.start("visible");
    }
  }, [isInView, controls]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100,
        damping: 15,
      },
    },
  };

  const floatingAnimation = {
    y: [0, -10, 0],
    transition: {
      duration: 4,
      repeat: Infinity,
      ease: "easeInOut",
    },
  };

  const values = [
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Integrity First",
      description: "We deliver on what we said we would do, when we said we would do it.",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Timely Delivery",
      description: "If unable to meet deadlines, we notify and commit to a new promise.",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: <HeartHandshake className="w-6 h-6" />,
      title: "Trust & Transparency",
      description: "Open communication and honest dealings with all stakeholders.",
      color: "from-orange-500 to-red-500",
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Excellence in Design",
      description: "Creating inspiring spaces that blend functionality with aesthetics.",
      color: "from-emerald-500 to-teal-500",
    },
  ];

  const stats = [
    { value: "500+", label: "Projects Completed", icon: <Award /> },
    { value: "98%", label: "Client Satisfaction", icon: <Star /> },
    { value: "150+", label: "Expert Team", icon: <Users /> },
    { value: "12+", label: "Years of Excellence", icon: <CheckCircle /> },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative py-20 md:py-28 lg:py-32 overflow-hidden bg-gradient-to-br from-gray-50 via-white to-gray-50"
    >
      {/* 3D Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            x: [0, 100, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-amber-200/20 to-rose-200/20 rounded-full blur-3xl"
        />
        <motion.div
          animate={{
            x: [0, -80, 0],
            y: [0, 60, 0],
            scale: [1, 1.3, 1],
          }}
          transition={{
            duration: 25,
            repeat: Infinity,
            ease: "linear",
          }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-l from-blue-200/20 to-purple-200/20 rounded-full blur-3xl"
        />
        
        {/* 3D Floating Shapes */}
        <motion.div
          animate={floatingAnimation}
          className="absolute top-40 right-20 hidden lg:block"
        >
          <div className="w-16 h-16 bg-gradient-to-br from-amber-400 to-orange-500 rounded-2xl rotate-12 opacity-20 blur-sm" />
        </motion.div>
        <motion.div
          animate={{
            y: [0, 15, 0],
            rotate: [0, 45, 0],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute bottom-40 left-20 hidden lg:block"
        >
          <div className="w-12 h-12 bg-gradient-to-tr from-purple-400 to-pink-500 rounded-full opacity-20 blur-sm" />
        </motion.div>
      </div>

      <div className="container relative z-10 px-4 mx-auto sm:px-6 lg:px-8">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate={controls}
          className="max-w-7xl mx-auto"
        >
          {/* Header Section */}
          <motion.div variants={itemVariants} className="text-center mb-12 md:mb-16 lg:mb-20">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 mb-4 rounded-full bg-gradient-to-r from-amber-100 to-rose-100 border border-amber-200/50 shadow-sm">
              <Sparkles className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-semibold tracking-wider text-amber-800 uppercase">
                Our Philosophy
              </span>
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent mb-4">
              ROYAL INTERIORS & DÉCOR
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Shaping Workspaces with <span className="font-semibold text-amber-600">Integrity</span> and{" "}
              <span className="font-semibold text-rose-600">Style</span>
            </p>
          </motion.div>

          {/* Main Description Card with 3D Effect */}
          <motion.div
            variants={itemVariants}
            className="relative mb-16 md:mb-20"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-amber-500/10 to-rose-500/10 rounded-2xl blur-xl transform rotate-1" />
            <div className="relative bg-white/80 backdrop-blur-sm rounded-2xl shadow-2xl border border-gray-100 overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-br from-amber-400/10 to-rose-400/10 rounded-full -translate-y-32 translate-x-32" />
              <div className="p-6 md:p-8 lg:p-10">
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div className="flex-1">
                    <div className="inline-flex items-center gap-2 mb-4">
                      <div className="w-1 h-8 bg-gradient-to-b from-amber-500 to-rose-500 rounded-full" />
                      <p className="text-sm font-semibold text-amber-600 uppercase tracking-wider">
                        About Us
                      </p>
                    </div>
                    <p className="text-gray-700 leading-relaxed text-base md:text-lg">
                      At <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-700 to-rose-700">Royal Interior & Décor</span>, 
                      we value delivering on what we said we would do when we said we would do it. 
                      When we can't give our promise, we notify all interested parties and commit to a new promise. 
                      <span className="block mt-3 font-semibold text-gray-800">
                        Integrity is at the core of how we operate.
                      </span>
                    </p>
                  </div>
                  
                  {/* 3D Stats Card */}
                  <motion.div
                    whileHover={{ scale: 1.02, y: -5 }}
                    className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl p-6 shadow-xl w-full lg:w-80"
                  >
                    <div className="grid grid-cols-2 gap-4">
                      {stats.map((stat, idx) => (
                        <div key={idx} className="text-center">
                          <div className="text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-400 to-rose-400">
                            {stat.value}
                          </div>
                          <div className="text-xs text-gray-400 mt-1">{stat.label}</div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Values Grid with 3D Cards */}
          <motion.div
            variants={containerVariants}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-16"
          >
            {values.map((value, idx) => (
              <motion.div
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -10, scale: 1.02 }}
                transition={{ type: "spring", stiffness: 300 }}
                className="group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-gray-200 to-gray-100 rounded-2xl blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="relative bg-white rounded-2xl shadow-lg border border-gray-100 p-6 hover:shadow-2xl transition-all duration-300 overflow-hidden">
                  <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-br ${value.color} rounded-full -translate-y-16 translate-x-16 opacity-10 group-hover:opacity-20 transition-opacity duration-500`} />
                  
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${value.color} text-white mb-4 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                    {value.icon}
                  </div>
                  
                  <h3 className="text-xl font-bold text-gray-800 mb-2">
                    {value.title}
                  </h3>
                  
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {value.description}
                  </p>
                  
                  <motion.div
                    initial={{ x: -10, opacity: 0 }}
                    whileHover={{ x: 0, opacity: 1 }}
                    className="mt-4 flex items-center gap-1 text-sm font-semibold text-transparent bg-clip-text bg-gradient-to-r from-amber-600 to-rose-600"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </motion.div>
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Trust Badge Section */}
          <motion.div
            variants={itemVariants}
            className="text-center"
          >
            <div className="inline-flex flex-wrap items-center justify-center gap-3 px-6 py-3 bg-white rounded-full shadow-lg border border-gray-100">
              <Shield className="w-5 h-5 text-emerald-500" />
              <span className="text-sm font-medium text-gray-700">
                Trusted by 500+ businesses across India
              </span>
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default InteriorProfile;