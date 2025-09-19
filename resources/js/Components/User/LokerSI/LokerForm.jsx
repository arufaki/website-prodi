import { CKEditor } from "@ckeditor/ckeditor5-react";
import ClassicEditor from "@ckeditor/ckeditor5-build-classic";
import FormModal from "../../Elements/FormModal";
import InputField from "../../Elements/InputField";
import SelectField from "../../Elements/SelectField";

const optionsWorkLocation = [
    { value: "On-site", label: "On-site" },
    { value: "Remote", label: "Remote" },
    { value: "Hybrid", label: "Hybrid" },
];

const optionsEmploymentType = [
    { value: "Full-time", label: "Full-time" },
    { value: "Part-time", label: "Part-time" },
    { value: "Internship", label: "Internship" },
    { value: "Freelance", label: "Freelance" },
];

const optionsCategory = [
    { value: "developer", label: "Developer" },
    { value: "design", label: "Design" },
    { value: "data_analyst", label: "Data Analyst" },
    { value: "it_support", label: "IT Support" },
    { value: "quality_assurance", label: "Quality Assurance" },
    { value: "business_analyst", label: "Business Analyst" },
    { value: "project_management", label: "Project Management" },
    { value: "product_management", label: "Product Management" },
    { value: "software_engineering", label: "Software Engineering" },
];

const LokerForm = ({
    isModalOpen,
    setIsModalOpen,
    isEditMode,
    isProcessing,
    formData,
    errors,
    handleChange,
    handleSelect,
    handleSubmit,
    handleEditorChange,
}) => {
    return (
        <FormModal
            isModalOpen={isModalOpen}
            setIsModalOpen={setIsModalOpen}
            title={isEditMode ? "Edit Loker" : "Tambah Loker"}
            modalStyle="max-w-2xl h-fit"
            onSubmit={(e) => handleSubmit(e, "/user/job-vacancy/")}
            disabled={isProcessing}
        >
            <InputField
                label="Title"
                id="title"
                name="title"
                type="text"
                value={formData.title}
                onChange={handleChange}
                error={errors.title}
                placeholder="Masukkan judul pekerjaan..."
            />
            <InputField
                label="Location"
                id="location"
                name="location"
                type="text"
                value={formData.location}
                onChange={handleChange}
                error={errors.location}
                placeholder="Masukkan lokasi..."
            />
            <SelectField
                label="Work Location"
                id="work_location"
                name="work_location"
                value={formData.work_location}
                onChange={(selected) => handleSelect(selected, "work_location")}
                error={errors.work_location}
                options={optionsWorkLocation}
                placeholder="Pilih tipe lokasi kerja..."
            />
            <SelectField
                label="Category"
                id="category"
                name="category"
                value={formData.category}
                onChange={(selected) => handleSelect(selected, "category")}
                error={errors.category}
                options={optionsCategory}
                placeholder="Pilih kategori..."
            />
            <SelectField
                label="Employment Type"
                id="employment_type"
                name="employment_type"
                value={formData.employment_type}
                onChange={(selected) =>
                    handleSelect(selected, "employment_type")
                }
                error={errors.employment_type}
                options={optionsEmploymentType}
                placeholder="Pilih tipe pekerjaan..."
            />
            <InputField
                label="Company"
                id="company"
                name="company"
                type="text"
                value={formData.company}
                onChange={handleChange}
                error={errors.company}
                placeholder="Masukkan nama perusahaan..."
            />
            <InputField
                label="Link"
                id="link"
                name="link"
                type="text"
                value={formData.link}
                onChange={handleChange}
                error={errors.link}
                placeholder="Masukkan link loker..."
            />
            <div className="mb-4 w-full">
                <label
                    htmlFor="description"
                    className="block text-gray-700 font-medium mb-1"
                >
                    Description
                </label>
                <CKEditor
                    editor={ClassicEditor}
                    data={formData.description || ""}
                    onChange={(event, editor) => {
                        const contentData = editor.getData();
                        handleEditorChange(contentData, "description");
                    }}
                    config={{
                        licenseKey: "GPL",
                        toolbar: [
                            "heading",
                            "|",
                            "bold",
                            "italic",
                            "link",
                            "bulletedList",
                            "numberedList",
                            "blockQuote",
                            "|",
                            "undo",
                            "redo",
                        ],
                        placeholder: "Masukkan isi deskripsi loker...",
                    }}
                />
                {errors.description && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.description}
                    </p>
                )}
            </div>
        </FormModal>
    );
};

export default LokerForm;

