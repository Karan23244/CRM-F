import{r as x,j as e}from"./index-N59nFlmQ.js";import{F as h}from"./Table-CHg2AYL4.js";const j=({title:o,dataSource:d,loading:f=!1,columns:s,rowKey:m="id",pagination:c={pageSizeOptions:["10","20","50","100","200","500"],showSizeChanger:!0,defaultPageSize:10,showTotal:(a,t)=>`${t[0]}-${t[1]} of ${a} items`},summary:p,bordered:w=!1,className:b="",defaultColWidth:l=230,maxColWidth:i=300,minColWidth:n=120,...u})=>{const a=x.useMemo(()=>s.map(t=>{const r=Math.min(Math.max(t.width??l,n),i);return{...t,width:r,ellipsis:!1,title:e.jsx("div",{className:"header-cell-wrapper",title:typeof t.title=="string"?t.title:void 0,children:t.title})}}),[s,l,n,i]);return e.jsxs("div",{className:b,children:[o&&e.jsx("h2",{className:"text-xl font-semibold text-gray-800 mb-4",children:o}),e.jsx(h,{bordered:!0,dataSource:d,loading:f,columns:a,rowKey:m,pagination:c,summary:p,tableLayout:"fixed",scroll:{x:a.reduce((t,r)=>t+r.width,0),y:600},className:"custom-table",...u}),e.jsx("style",{jsx:!0,children:`
        .custom-table .ant-table-thead > tr > th {
          background-color: #f3f6fb !important;
          color: #2f5d99 !important;
          font-weight: 600;
          font-size: 14px;
          text-align: left !important;
          white-space: nowrap;
        }

        .custom-table .ant-table-tbody > tr > td {
          text-align: left !important;
          font-size: 13px;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }

        .custom-table .ant-table-tbody > tr:hover > td {
          background-color: #f9fbff !important;
        }

        .custom-table .ant-table-summary {
          background-color: #f8fafc !important;
          font-weight: 600;
        }
      `})]})};export{j as S};
