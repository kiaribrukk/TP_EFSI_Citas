function Campo({ label, type, textarea }) {
  return (
    <>
      <label>{label}</label>
      {textarea ? (
        <textarea className="u-full-width"></textarea>
      ) : (
        <input type={type} className="u-full-width" />
      )}
    </>
  )
}

export default Campo