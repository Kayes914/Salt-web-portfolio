import React from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import { AreaChart, LineChart, BarChart, Area, Line, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Dot } from 'recharts';

const historyTimeline = [
  {
    year: 1970,
    key_metric: "Company Founded",
    value: "First Salt Production",
    impact: "Regional Market Entry",
    visualization: {
      type: "area",
      data: [
        { name: '1970', value: 10, growth: 0 },
        { name: '1975', value: 30, growth: 200 },
        { name: '1980', value: 50, growth: 400 },
        { name: '1985', value: 80, growth: 700 }
      ],
      color: "#2563eb", // blue-600
      startYear: 1970,
      endYear: 1985
    },
    icon: "🌅",
    color: "from-blue-100 to-blue-200",
    specialClass: "lg:col-span-2"
  },
  {
    year: 1985,
    key_metric: "Production Capacity",
    value: "5,000 Tons/Year",
    impact: "Technological Breakthrough",
    visualization: {
      type: "bar",
      data: [
        { name: 'A', value: 30 },
        { name: 'B', value: 60 },
        { name: 'C', value: 90 },
        { name: 'D', value: 120 },
        { name: 'E', value: 150 }
      ],
      color: "#16a34a" // green-600
    },
    icon: "🏭",
    color: "from-green-100 to-green-200",
    specialClass: ""
  },
  {
    year: 2000,
    key_metric: "Market Expansion",
    value: "International Exports",
    impact: "Global Presence",
    visualization: {
      type: "global-network",
      countries: 5,
      markets: 3,
      color: "#9333ea" // purple-600
    },
    icon: "🌍",
    color: "from-purple-100 to-purple-200",
    specialClass: ""
  },
  {
    year: 2015,
    key_metric: "Sustainability",
    value: "Carbon Neutral",
    impact: "Environmental Leadership",
    visualization: {
      type: "area",
      data: [
        { name: '1970', value: 20, growth: 0 },
        { name: '1975', value: 40, growth: 100 },
        { name: '1980', value: 60, growth: 200 },
        { name: '1985', value: 80, growth: 300 }
      ],
      color: "#10b981", // emerald-600
      startYear: 1970,
      endYear: 1985
    },
    icon: "🌿",
    color: "from-emerald-100 to-emerald-200",
    specialClass: "lg:col-span-2"
  }
];

const VisualizationChart = ({ type, visualization, color }) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.1
  });

  const renderVisualization = () => {
    if (!inView) {
      return (
        <div className="w-full h-16 bg-gray-100/50 rounded animate-pulse">
          <div className="h-full w-0 bg-gray-200"></div>
        </div>
      );
    }

    if (type === "global-network") {
      return (
        <div className="w-full h-24 flex items-center justify-center relative">
          <svg viewBox="0 0 200 100" className="w-full h-full">
            {/* Central Node */}
            <circle 
              cx="100" 
              cy="50" 
              r="10" 
              fill={color} 
              fillOpacity="0.7"
            />

            {/* Connecting Lines */}
            {[30, 70, 130, 170].map((x, index) => (
              <React.Fragment key={index}>
                <line 
                  x1="100" 
                  y1="50" 
                  x2={x} 
                  y2="20" 
                  stroke={color} 
                  strokeWidth="2" 
                  strokeDasharray="5,5"
                  opacity="0.5"
                />
                <circle 
                  cx={x} 
                  cy="20" 
                  r="5" 
                  fill={color} 
                  fillOpacity="0.5"
                />
              </React.Fragment>
            ))}
          </svg>
          <div className="absolute bottom-0 left-0 right-0 text-center">
            <div className="text-xs text-gray-600">
              <span className="font-bold text-sm">{visualization.countries}</span> Countries
              <span className="mx-2">•</span>
              <span className="font-bold text-sm">{visualization.markets}</span> Markets
            </div>
          </div>
        </div>
      );
    }

    if (type === "area") {
      return (
        <ResponsiveContainer width="100%" height={120}>
          <AreaChart 
            data={visualization.data}
            margin={{ top: 10, right: 10, left: 10, bottom: 0 }}
          >
            <CartesianGrid style={{ display: 'none' }} />
            <XAxis 
              dataKey="name" 
              style={{ 
                fontSize: '10px', 
                fill: 'gray' 
              }} 
            />
            <YAxis style={{ display: 'none' }} />
            <Area 
              dataKey="value" 
              stroke={color} 
              fill={`${color}40`}
              strokeWidth={3} 
              dot={false}
              animationDuration={2000}
              isAnimationActive={true}
              animationBegin={0}
              animationEasing="linear"
            />
            <Tooltip 
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const data = payload[0].payload;
                  return (
                    <div className="bg-white p-2 rounded shadow-lg">
                      <p className="text-sm font-bold">{data.name}</p>
                      <p className="text-xs text-gray-600">Value: {data.value}</p>
                      <p className="text-xs text-green-600">Growth: {data.growth || 0}%</p>
                    </div>
                  );
                }
                return null;
              }}
            />
          </AreaChart>
        </ResponsiveContainer>
      );
    }

    if (type === "bar") {
      return (
        <ResponsiveContainer width="100%" height={100}>
          <BarChart 
            data={visualization.data}
            margin={{ top: 5, right: 0, left: 0, bottom: 5 }}
          >
            <Bar 
              dataKey="value" 
              fill={color} 
              fillOpacity={0.6}
              animationDuration={1000}
              animationBegin={0}
            />
          </BarChart>
        </ResponsiveContainer>
      );
    }

    return null;
  };

  return (
    <motion.div 
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ 
        opacity: inView ? 1 : 0, 
        scale: inView ? 1 : 0.9 
      }}
      transition={{ duration: 0.5 }}
      className="w-full h-32 opacity-70 flex flex-col justify-center items-center"
    >
      {renderVisualization()}
    </motion.div>
  );
};

const OurHistory = () => {
  return (
    <div className="bg-[#F9FAFB] py-16">
      <div className="container mx-auto px-4 max-w-[900px]">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-[#0A2342] mb-4 
            relative inline-block
            after:absolute after:-bottom-3 after:left-1/2 after:transform after:-translate-x-1/2 
            after:w-24 after:h-1 after:bg-[#1A5F7A]">
            Our Journey
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A chronicle of innovation, growth, and excellence in salt production
          </p>
        </div>

        {/* Advanced Bento Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {historyTimeline.map((milestone, index) => (
            <div 
              key={milestone.year}
              className={`
                ${milestone.specialClass}
                bg-gradient-to-br ${milestone.color}
                rounded-3xl 
                p-6
                relative
                overflow-hidden
                min-h-[300px]
                shadow-lg
                group
                transform transition-all duration-300
                hover:scale-[1.02]
                hover:shadow-xl
                flex flex-col justify-between
              `}
            >
              {/* Year Overlay */}
              <div className="absolute top-4 right-4 text-6xl font-bold opacity-20 text-white">
                {milestone.year}
              </div>

              {/* Content Container */}
              <div className="relative z-10 space-y-4">
                {/* Metric Section */}
                <div className="bg-white/20 backdrop-blur-sm rounded-xl p-4 space-y-2">
                  <div className="text-sm uppercase tracking-wider text-gray-700 font-semibold">
                    {milestone.key_metric}
                  </div>
                  <div className="text-2xl font-bold text-[#0A2342]">
                    {milestone.value}
                  </div>
                </div>

                {/* Visualization Section */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-3">
                  <VisualizationChart 
                    type={milestone.visualization.type}
                    visualization={milestone.visualization}
                    color={milestone.visualization.color}
                  />
                </div>

                {/* Impact Section */}
                <div className="bg-white/10 backdrop-blur-sm rounded-xl p-4">
                  <div className="text-base text-gray-800 font-medium flex items-center space-x-2">
                    <span className="text-2xl">{milestone.icon}</span>
                    <span>{milestone.impact}</span>
                  </div>
                </div>
              </div>

              {/* Decorative Gradient Overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default OurHistory;
