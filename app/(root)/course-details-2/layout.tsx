
export default function CourseLayout({
  children,
  curriculum,
  content,
}: Readonly<{
  children: React.ReactNode;
  curriculum: React.ReactNode;
  content: React.ReactNode;
}>) {
  return (
    <>
      {children}
      <div className="container-fluid flex flex-col lg:flex-row gap-4 lg:gap-14 lg:mt-4">
        {content}
        {curriculum}
      </div>
    </>

  );
}