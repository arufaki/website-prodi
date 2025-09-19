import { Head } from "@inertiajs/react";
import Ormawa from "../../Components/Admin/RuangMahasiswa/Ormawa";
import AcademicFile from "../../Components/Admin/RuangMahasiswa/AcademicFile";
import RepositoryPractice from "../../Components/Admin/RuangMahasiswa/RepositoryPractice";

const RuangMahasiswa = ({
    ormawas,
    academicFiles,
    acceptedRepository,
    pendingRequests,
    auth,
}) => {
    return (
        <>
            <Head title="Ruang Mahasiswa" />
            <AcademicFile academicFiles={academicFiles} auth={auth} />
            <RepositoryPractice
                acceptedRepository={acceptedRepository}
                pendingRequests={pendingRequests}
                auth={auth}
            />
            <Ormawa ormawas={ormawas} auth={auth} />
        </>
    );
};

export default RuangMahasiswa;
