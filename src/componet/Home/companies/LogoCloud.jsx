

const LogoCloud = () => {
  const logos = [
    { name: 'Amazon', url: '/image/companies/amazon-logo.png' },
    { name: 'Dribbble', url: '/image/companies/dribble.png' },
    { name: 'HubSpot', url: '/image/companies/hubspot.png' },
    { name: 'Notion', url: '/image/companies/notion.png' },
    { name: 'Netflix', url: '/image/companies/netflix.png' },
    { name: 'Zoom', url: '/image/companies/zoom.png' },
  ];

  return (
    <div className="bg-base-200 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 lg:justify-between">
          {logos.map((logo) => (
            <img
              key={logo.name}
              className="h-8 w-auto grayscale opacity-70 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
              src={logo.url}
              alt={logo.name}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LogoCloud;