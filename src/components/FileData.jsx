import React from "react";

/**
 * Renders information about the user obtained from MS Graph
 * @param props 
 */
export const FileData = (props) => {
    return (
        <div id="file-list-div">
            <h3>File list in your drive<button onClick={props.onRefresh}>Refresh</button></h3>
            {
                props.fileData.map(fileData => (
                    <p key={fileData.id}>
                        <strong>{fileData.name}</strong>
                        {fileData.lastModifiedDateTime}
                        <button onClick={() => {props.onCallCopy(fileData)}}>Create Copy</button>
                    </p>
                ))
            }
        </div>
    );
};