import React from "react";
import "./InputForm.css"

const InputForm = () => {
    return (<>

        <div className="tabledata">
            <h1>
                update product
            </h1>
            <table className="table table-striped table-hover">
                <thead>
                    <tr>
                        <th>
                            id
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input type="text" name="" id="" />
                        </td>
                    </tr>
                </tbody>
                <thead>
                    <tr>
                        <th>
                            <label htmlFor="">Productname</label>
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input type="text" name="" id="" placeholder="productName" />
                        </td>
                    </tr>
                </tbody>
                <thead>
                    <tr>
                        <th>
                            price
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input type="text" name="" id="" placeholder="price" />
                        </td>
                    </tr>
                </tbody>
                <thead>
                    <tr>
                        <th>
                            category
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <input type="text" name="" id="" placeholder="men women shoes" />
                        </td>
                    </tr>
                </tbody>
                <thead>
                    <tr>
                        <th>
                            action
                        </th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <td>
                            <button type="button" class="btn btn-outline-warning">Danger</button>
                        </td>
                    </tr>
                </tbody>













            </table>









        </div>

    </>)
}
export default InputForm