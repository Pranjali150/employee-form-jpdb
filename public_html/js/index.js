alert("JS Loaded Successfully");
var jpdbBaseURL = "http://api.login2explore.com:5577";
var jpdbIRL = "/api/irl";
var jpdbIML = "/api/iml";
var empDBName = "EMP-DB";
var empRelationName = "EmpData";
var connToken = "90934839|-31949264906018556|90957867"; // demo token

// -------------------- Utility Functions --------------------

function disableAll() {
    $("#save").prop("disabled", true);
    $("#change").prop("disabled", true);
    $("#reset").prop("disabled", true);
}

function enableSave() {
    $("#save").prop("disabled", false);
    $("#change").prop("disabled", true);
    $("#reset").prop("disabled", false);
}

function enableChange() {
    $("#save").prop("disabled", true);
    $("#change").prop("disabled", false);
    $("#reset").prop("disabled", false);
}

function resetForm() {
    $("#empform")[0].reset();
    disableAll();
    $("#empid").focus();
}

// -------------------- Page Load --------------------

$(document).ready(function () {
    disableAll();
    $("#empid").focus();
});

// -------------------- Get Employee --------------------

function getEmp() {
    var empId = $("#empid").val();

    if (empId === "") {
        disableAll();
        return;
    }

    var getRequest = createGET_BY_KEYRequest(
        connToken,
        empDBName,
        empRelationName,
        JSON.stringify({ empid: empId })
    );

    jQuery.ajaxSetup({ async: false });
    var res = executeCommandAtGivenBaseUrl(
        getRequest,
        jpdbBaseURL,
        jpdbIRL
    );
    jQuery.ajaxSetup({ async: true });

    if (res.status === 200) {
        // Record exists → fill data & enable Change
        var data = JSON.parse(res.data).record;

        $("#empname").val(data.empname);
        $("#empsal").val(data.empsal);
        $("#hra").val(data.hra);
        $("#da").val(data.da);
        $("#deduct").val(data.deduct);

        enableChange();
    } else {
        // Record does not exist → allow Save
        enableSave();
    }
}

// -------------------- Save Data --------------------

function saveData() {
    var jsonObj = {
        empid: $("#empid").val(),
        empname: $("#empname").val(),
        empsal: $("#empsal").val(),
        hra: $("#hra").val(),
        da: $("#da").val(),
        deduct: $("#deduct").val()
    };

    var putRequest = createPUTRequest(
        connToken,
        JSON.stringify(jsonObj),
        empDBName,
        empRelationName
    );

    jQuery.ajaxSetup({ async: false });
    executeCommandAtGivenBaseUrl(
        putRequest,
        jpdbBaseURL,
        jpdbIML
    );
    jQuery.ajaxSetup({ async: true });

    alert("Employee Data Saved Successfully");
    resetForm();
}

// -------------------- Change Data --------------------

function changeData() {
    var jsonObj = {
        empid: $("#empid").val(),
        empname: $("#empname").val(),
        empsal: $("#empsal").val(),
        hra: $("#hra").val(),
        da: $("#da").val(),
        deduct: $("#deduct").val()
    };

    var updateRequest = createUPDATERecordRequest(
        connToken,
        JSON.stringify(jsonObj),
        empDBName,
        empRelationName,
        $("#empid").val()
    );

    jQuery.ajaxSetup({ async: false });
    executeCommandAtGivenBaseUrl(
        updateRequest,
        jpdbBaseURL,
        jpdbIML
    );
    jQuery.ajaxSetup({ async: true });

    alert("Employee Data Updated Successfully");
    resetForm();
}

