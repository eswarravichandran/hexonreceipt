import { useContext, useEffect, useState } from 'react';
import '../css/generateinvoice.css';
import { FaEdit } from "react-icons/fa";
import { MdDelete } from "react-icons/md";
import { toast } from 'react-toastify';
import html2pdf from "html2pdf.js";
import hexonlogo from '../images/hexonlogo.png';
import { DataContext } from './DataProvider';

export const GenerateInvoice = () => {

    const { data } = useContext(DataContext);
    const [ programData, setProgramData ] = useState([]);
    const [ editIndex, setEditIndex ] = useState(null);
    const [ subTotal, setSubTotal ] = useState(0);
    const [ trTotal, setTrTotal ] = useState(0);

    const [ customerData, setCustomerData ] = useState({
        companyName: '',
        addressLine1: '',
        addressLine2: '',
        addressLine3: '',
        gstinNo: '',
        invoiceNo: '',
        orderNo: '',
        discount: 0,
        totDays: 0,
        startDte: ''
    });

    const [ invoiceData, setInvoiceData ] = useState({
        programDesc: '',
        batchSize: '',
        noOfSessions: '',
        contDte: '',
        amt: ''
    });

    const handleCustomerChange = (e) => {
        const { name, value } = e.target;

        if(name === 'discount' && isNaN(value)) {
            toast.warning('Amount should be numeric!');
            return;
        }
        setCustomerData(prev => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleProgramChange = (e) => {
        const { name, value } = e.target;
        if(name === 'amt' && isNaN(value)) {
            toast.warning('Amount should be numeric!');
            return;
        }
        setInvoiceData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleDelete = (index) => {
        setProgramData(prev =>
            prev.filter((_, i) => i !== index)
        );
    };

    const handleEdit = (index) => {
        setInvoiceData({ ...programData[index] });
        setEditIndex(index);
    };

    const handleAddOrUpdate = () => {

        if(invoiceData.programDesc && invoiceData.batchSize && invoiceData.noOfSessions && invoiceData.contDte && invoiceData.amt) {
            let updatedList;

            if (editIndex !== null) {
                updatedList = programData.map((item, index) =>
                    index === editIndex ? invoiceData : item
                );
            } else {
                updatedList = [...programData, invoiceData];
            }

            setProgramData(updatedList);
            calculateSubTotal(updatedList);
            calculateTrTotal(updatedList);

            setInvoiceData({
                programDesc: '',
                batchSize: '',
                noOfSessions: '',
                contDte: '',
                amt: ''
            });
            setEditIndex(null);
        }
        else {
            toast.warning('Please fill all the program details!');
        }
    };

    const formatINR = (amount) => {

        if(amount == null || isNaN(amount)) return "₹0.00";

        let number = Number(amount).toFixed(2);
        let parts = number.split(".");
        let integerPart = parts[0];
        let decimalPart = parts[1];

        let lastThree = integerPart.slice(-3);
        let otherNumbers = integerPart.slice(0, -3);

        if(otherNumbers !== "") {
            lastThree = "," + lastThree;
        }

        let formatted = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;

        // return "₹" + formatted + "." + decimalPart;
        return formatted + "." + decimalPart;
    };

    const calculateSubTotal = (list) => {
        const total = list ? list.reduce(
            (sum, item) => sum + Number(item.amt || 0), 0): 0;
        setSubTotal(total);
    };

    const calculateTrTotal = (list) => {
        const total = list?.reduce((sum, item) => {
            if (item.programDesc?.toUpperCase().includes('GST')) {
                return sum + Number(item.amt || 0);
            }
            return sum;
        }, 0) || 0;
        setTrTotal(total);
    };



    const downloadPDF = () => {
        const element = document.getElementById("invoice-pdf");

        const options = {
            margin: 10,
            filename: data + "-" + customerData.invoiceNo + "-" + customerData.orderNo + ".pdf",
            image: { type: "jpeg", quality: 0.98 },
            html2canvas: { scale: 2 },
            jsPDF: { unit: "mm", format: "a4", orientation: "portrait" }
        };

        html2pdf().set(options).from(element).save();
    };

    const formatCurrentDate = () => {
        const date = new Date();

        const day = date.getDate();
        const month = date.toLocaleString("en-US", { month: "short" }).toUpperCase();
        const year = date.getFullYear();

        return `${day} ${month} ${year}`;
    };

    const cleanStr = (value) => {
        return value?.replace(/\s*GST\s*/gi, '').trim();
    }

    const getEndDate = (startDate, days) => {
        if(!startDate || !days) return '';

        const date = new Date(startDate);
        date.setDate(date.getDate() + Number(days));

        const day = String(date.getDate()).padStart(2, '0');

        const month = String(date.getMonth() + 1).padStart(2, '0');

        const year = date.getFullYear();

        return `${day}/${month}/${year}`;
    }


    useEffect(() => {
        if(!Array.isArray(programData)) {
            setSubTotal(0);
            setTrTotal(0);
            return;
        }

        const sTotal = programData.reduce(
            (sum, item) => sum + Number(item?.amt || 0),
            0
        );

        const tTotal = programData?.reduce((sum, item) => {
            if (item.programDesc?.toUpperCase().includes('GST')) {
                return sum + Number(item.amt || 0);
            }
            return sum;
        }, 0) || 0;

        setTrTotal(tTotal);
        setSubTotal(sTotal);

    }, [programData]);

    return (
        <>
        <div className='generate-card'>
            <div className='address-card'>
                <h2>Customer details</h2>
                <div className='address-details'>
                    <div>
                        <label>Company Name: </label>
                        <input type='text' name='companyName' placeholder='Company Name' value={customerData.companyName} onChange={ handleCustomerChange } />
                    </div>
                    <div>
                        <label>Address Line 1: </label>
                        <input type='text' name='addressLine1' placeholder='Address Line 1' value={customerData.addressLine1} onChange={ handleCustomerChange } />
                    </div>
                    <div>
                        <label>Address Line 2: </label>
                        <input type='text' name='addressLine2' placeholder='Address Line 2' value={customerData.addressLine2} onChange={ handleCustomerChange } />
                    </div>
                    <div>
                        <label>Address Line 3: </label>
                        <input type='text' name='addressLine3' placeholder='Address Line 3' value={customerData.addressLine3} onChange={ handleCustomerChange } />
                    </div>
                    <div>
                        <label>GSTIN No.: </label>
                        <input type='text' name='gstinNo' placeholder='GSTIN No' value={customerData.gstinNo} onChange={ handleCustomerChange } />
                    </div>
                </div>
            </div>
            <div className='program-card'>
                <h2>Program details</h2>
                <div className='program-details'>
                    <div>
                        <label>Program Description: </label>
                        <input type='text' name='programDesc' placeholder='Program Description' value={invoiceData.programDesc} onChange={ handleProgramChange }/>
                    </div>
                    <div>
                        <label>Batch size: </label>
                        <input type='text' name='batchSize' placeholder='Batch size' value={invoiceData.batchSize} onChange={ handleProgramChange }/>
                    </div>
                    <div>
                        <label>No. of session(s): </label>
                        <input type='text' name='noOfSessions' placeholder='No of session(s)' value={invoiceData.noOfSessions} onChange={ handleProgramChange }/>
                    </div>
                    <div>
                        <label>Conducted date(s): </label>
                        <input type='text' name='contDte' placeholder='Conducted date(s)' value={invoiceData.contDte} onChange={ handleProgramChange }/>
                    </div>
                    <div>
                        <label>Amount in Rs: </label>
                        <input type='text' name='amt' placeholder='Amount in Rs' value={invoiceData.amt} onChange={ handleProgramChange }/>
                    </div>
                </div>
                <button onClick={handleAddOrUpdate}>
                    {editIndex !== null ? "Update Program" : "Add Program"}
                </button>
            </div>
        </div>
        <div className='invoice-tbl'>
            <h2>{data}</h2>
            <div className='invoice-tbl-info'>
                <div>
                    <label>{data} No.: </label>
                    <input type='text' name='invoiceNo' placeholder={`${data[0].toUpperCase()}${(data.substr(1)).toLowerCase()} No`} value={customerData.invoiceNo} onChange={ handleCustomerChange }/>
                </div>
                <div>
                    <label>PURCHASE ORDER No.: </label>
                    <input type='text' name='orderNo' placeholder='Order No' value={customerData.orderNo} onChange={ handleCustomerChange }/>
                </div>
            </div>
            <div className='invoice-tbl-cnt'>
                <div className='tbl-scroll'>
                    <table className="program-table" border="1">
                        <thead>
                            <tr>
                                <th>SI No.</th>
                                <th>Program Description</th>
                                <th>Batch Size</th>
                                <th>No. of Sessions</th>
                                <th>Date</th>
                                <th>Amount (Rs.)</th>
                                <th>Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {programData.length === 0 ? (
                            <tr>
                                <td colSpan="7" style={{ textAlign: "center" }}>No Programs Added</td>
                            </tr>
                            ) : (
                            programData.map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{cleanStr(item.programDesc)}</td>
                                    <td>{item.batchSize}</td>
                                    <td>{item.noOfSessions}</td>
                                    <td>{item.contDte}</td>
                                    <td>{formatINR(item.amt)}</td>
                                    <td>
                                        <button><FaEdit title='Edit' onClick={() => handleEdit(index)} /></button>
                                        <button><MdDelete title='Delete' onClick={() => handleDelete(index)} /></button>
                                    </td>
                                </tr>
                            ))
                        )}
                        </tbody>
                    </table>
                </div>
                {programData.length > 0 && (
                    <>
                    <div className='table-total'>
                        <div>
                            <label>Sub Total: </label>
                            <p>Rs. {formatINR(subTotal)}</p>
                        </div>
                        { Number(trTotal) > 0 && (
                            <div>
                                <label>Tax Amount (18%): </label>
                                <p> + {formatINR(Math.round((trTotal) * (18/100)))}</p>
                            </div>
                        )}
                        <div>
                            <label>Discount %: </label>
                            <input type='text' name='discount' placeholder='Discount %' value={customerData.discount} onChange={ handleCustomerChange } />
                        </div>
                        { Number(customerData.discount) > 0 && (
                            <div>
                                <label>Discount Amount ({customerData.discount || 0}%): </label>
                                <p> - {formatINR(Math.round((subTotal + ((trTotal) * (18/100))) * (customerData.discount/100)))}</p>
                            </div>
                        )}
                        { data === 'INVOICE' && (
                            <>
                            <div>
                                <label>Due Days: </label>
                                <input type='text' name='totDays' placeholder='No of days' value={customerData.totDays} onChange={ handleCustomerChange } />
                            </div>
                            { Number(customerData.totDays) > 0 && (
                                <div>
                                    <label>Start Date: </label>
                                    <input type='text' name='startDte' placeholder='YYYY-MM-DD' value={customerData.startDte} onChange={ handleCustomerChange } />
                                </div>
                            )}
                            </>
                        )}
                        <hr/>
                        <div>
                            <label>Total Amount: </label>
                            <p>Rs. {formatINR(Math.round((subTotal - ((subTotal + ((trTotal) * (18/100))) * (customerData.discount/100)) + ((trTotal) * (18/100)))))}</p>
                        </div>
                        <hr/>
                    </div>

                    {(customerData.companyName && customerData.addressLine1 && customerData.addressLine2 && customerData.addressLine3 && customerData.gstinNo && customerData.invoiceNo && customerData.orderNo) && (
                    <div className='checkout'>
                        <button onClick={downloadPDF}>Checkout & Print</button>
                    </div>
                    )}
                    
                    </>
                )}
            </div>
        </div>

        { programData.length > 0 && customerData.companyName && customerData.addressLine1 && customerData.addressLine2 && customerData.addressLine3 && customerData.gstinNo && customerData.invoiceNo && customerData.orderNo && (
        <>
            <h3 style={{textAlign:'center'}}>Preview Bill</h3>
            <div id="invoice-pdf">
                <h2>{ data }</h2>
                <div className="invoice-header">
                    <div className="left">
                        <h3>Hexon</h3>
                        <p>Learning & Development Company<br/>
                        No. 176, Flat No. 303, Texudo<br/>
                        Velachery, Chennai - 600042<br/>
                        Ph. 98846 70910, 89393 79713<br/><br/>
                        <strong>GSTIN No.:</strong> 33BEPPS3684Q1ZF
                        </p>
                        <br/><br/>
                        <h3>BILL TO</h3>
                        <br/>
                        <h3>{customerData.companyName}</h3>
                        <p>
                            {customerData.addressLine1}<br/>
                            {customerData.addressLine2}<br/>
                            {customerData.addressLine3}<br/><br/>
                            <strong>GSTIN No.:</strong> {customerData.gstinNo.toUpperCase()}
                        </p>
                    </div>
                    <div className="right">
                        <img src={ hexonlogo } alt="logo" className="logo" />
                        <div className='invoice-meta'>
                            <table>
                                <tr>
                                    <td><label>DATE: </label></td>
                                    <td><p>{formatCurrentDate()}</p></td>
                                </tr>
                                <tr>
                                    <td><label>{data} No.: </label></td>
                                    <td><p>{customerData.invoiceNo}</p></td>
                                </tr>
                                <tr>
                                    <td><label>PURCHASE ORDER No.: </label></td>
                                    <td><p>{customerData.orderNo}</p></td>
                                </tr>
                            </table>
                        </div>
                    </div>
                </div>
                <table className="invoice-table">
                    <thead>
                        <tr>
                            <th>SI No</th>
                            <th>Program Description</th>
                            <th>Batch Size</th>
                            <th>No of Sessions</th>
                            <th>Date</th>
                            <th style={{textAlign: 'right'}}>Amount (Rs.)</th>
                        </tr>
                    </thead>
                    <tbody>
                        {programData.map((item, index) => (
                            <tr key={index}>
                                <td>{index + 1}</td>
                                <td>{cleanStr(item.programDesc)}</td>
                                <td>{item.batchSize}</td>
                                <td>{item.noOfSessions}</td>
                                <td>{item.contDte}</td>
                                <td className="amount">{formatINR(item.amt)}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                <div className="total-section">
                    <div>
                        <table>
                            <tr>
                                <td><h4>Sub Total: </h4></td>
                                <td><h4>Rs. {formatINR(subTotal)}</h4></td>
                            </tr>
                            { Number(trTotal) > 0 && (
                                <tr>
                                    <td><h4>Tax Amount (18%): </h4></td>
                                    <td><h4>+ {formatINR(Math.round((trTotal) * (18/100)))}</h4></td>
                                </tr>
                            )}
                            { Number(customerData.discount) > 0 && (
                                <tr>
                                    <td><h4>Discount Amount ({customerData.discount || 0}%): </h4></td>
                                    <td><h4> - {formatINR(Math.round((subTotal + ((trTotal) * (18/100))) * (customerData.discount/100)))}</h4></td>
                                </tr>
                            )}
                            <tr>
                                <td style={{borderTop: '2px solid black', borderBottom: '2px solid black'}}><h4>Total Amount (Balance Due): </h4></td>
                                <td style={{borderTop: '2px solid black', borderBottom: '2px solid black'}}><h4>Rs. {formatINR(Math.round((subTotal - ((subTotal + ((trTotal) * (18/100))) * (customerData.discount/100)) + ((trTotal) * (18/100)))))}</h4></td>
                            </tr>
                            <tr>
                            </tr>
                        </table>
                    </div>
                </div>
                <br/>
                { data === 'INVOICE' && (
                    <>
                    <div className='account-details'>
                        <div>
                            <h3>Remarks / Payment Instructions:</h3>
                            <hr/>
                            <h4>Payee Name: { process.env.REACT_APP_ACC_HOLDER_NAME }</h4>
                            <h4>Bank Name: { process.env.REACT_APP_BANK_NAME }</h4>
                            <h4>Account No.: { process.env.REACT_APP_ACCOUNT_NO }</h4>
                            <h4>IFSC Code: { process.env.REACT_APP_IFSC }</h4>
                            <h4>Branch: { process.env.REACT_APP_BRANCH }</h4>
                        </div>
                    </div>
                    <br/>
                    { Number(customerData.totDays) > 0 && (
                        <div>
                            <h5>We request you to remit the full payment on or before {getEndDate(customerData.startDte, customerData.totDays)}.</h5>
                        </div>
                    )}
                    </>
                )}
                <div className='bottom-wordings'>
                    <h4>*** Computer generated {data.toLowerCase()} signature not required ***</h4>
                    <div>
                        <h4>For: Hexon</h4>
                        <h4>Selva Archana Pandian</h4>
                    </div>
                </div>
            </div>
        </>
        )}
        </>
    )
}