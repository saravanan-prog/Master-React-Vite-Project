export default function AddForm(
    { newFruit,fruitError,handleSubmit,handleChange}
) {
  return (
    <>
      <form onSubmit={handleSubmit}>
        <fieldset className="border rounded-3 p-3">
          <legend className="float-none w-auto px-3">Fruit Form</legend>
          <div className="bg-danger text-white text-center">
            {fruitError && <p> {newFruit + ` is already added.`} </p>}
          </div>
          <div>
            <label htmlFor="new-fruit" className="form-label">
              Enter new Fruit
            </label>
            <input
              id="new-fruit"
              type="text"
              onChange={handleChange}
              className="form-control"
              value={newFruit || ""}
            />
          </div>

          <div className="mt-3">
            <button type="submit" className="btn btn-primary">
              Add fruit
            </button>
          </div>
        </fieldset>
      </form>
    </>
  )
}
