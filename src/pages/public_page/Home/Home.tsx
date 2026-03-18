import Header from "../../../components/layout/Home/Header";
import ListCourse from "../../../components/layout/Home/ListCourse";
import SectionLuyenDe from "../../../components/layout/Home/SectionLuyenDe";
import Student from "../../../components/layout/Home/Student";
import Teacher from "../../../components/layout/Home/Teacher";

const Home = () => {
  return (
    <div>
      <div className="bg-gray-50 min-h-screen">
        <Header />
        <ListCourse />
      </div>
      <Teacher />
      <SectionLuyenDe />
      <Student />
    </div>
  );
};

export default Home;
