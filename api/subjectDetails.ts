import axiosInstance from "@/lib/axios";

export const subjectDetailsAPI = async (subjectId: string, batchSlug: string) => {
    try {
        const response = await axiosInstance.get(`webContains/getLecturesOfSubject?subjectId=${subjectId}&batchSlug=${batchSlug}`);
        return response.data;
    } catch (error) {
        console.error("Error in getting subject details :", error);
        throw error;
    }
}
