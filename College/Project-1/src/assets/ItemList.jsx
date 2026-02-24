import styles from "./ItemList.module.css";

function List(props) {
  return (
    <div className={styles.container}>
      <table className={styles.tableDesign}>
        <thead>
          {/* Header row with 3 columns */}
          <tr>
            <th className={styles.thDesign}>I.D</th>
            <th className={styles.thDesign}>Name</th>
            <th className={styles.thDesign}>Action</th>
          </tr>
        </thead>
        <tbody>
          {/* Data row MUST also have 3 columns */}
          {props.getData.map((items, index) => (
            <tr key={index}>
              <td className={styles.tdDesign}>{index + 1}</td>
              <td className={styles.tdDesign}>{items}</td>
              <td className={styles.tdDesign}>
                <button className={styles.actionBtn}>Delete</button>
                <p> </p>
                <button className={styles.actionBtn}>Edit</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default List;
