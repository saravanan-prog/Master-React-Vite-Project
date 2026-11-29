export default function ProfileForm(
    {
        formData,
        handleChange,
        handleSubmit
    }
) {


    return (
        <>
            <form onSubmit={handleSubmit}>
                <fieldset className="border rounded-3 p-3">
                    <legend className="float-none w-auto px-3">Profile Form</legend>
                    <div className="row">
                        <label className="form-label"> Candidate Name </label>
                        <input
                            type="text"
                            className="form-control"
                            name="candidatename"
                            value = {formData.candidatename || ""}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="row">
                        <label className="form-label"> Candidate Age </label>
                        <input
                            type="text"
                            className="form-control"
                            name="candidateAge"
                             value = {formData.candidateAge || ""}
                            onChange={handleChange}
                        />
                    </div>
                    <div className="mt-3">
                        <button type="submit" className="btn btn-primary">Submit</button>
                    </div>
                </fieldset>
            </form>
        </>

    )
}
