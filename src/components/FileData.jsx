import React from "react";

/**
 * Renders information about the user obtained from MS Graph
 * @param props 
 */
export const FileData = (props) => {
    return (
        <div id="file-list-div">
            <h3>File list in your drive</h3>
            {
                props.fileData.map(fileData => (
                    <p key={fileData.id}><strong>{fileData.name}</strong> {fileData.lastModifiedDateTime}</p>
                ))
            }
        </div>
    );
};