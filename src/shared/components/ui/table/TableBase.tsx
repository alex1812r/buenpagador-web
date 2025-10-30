import { type ReactNode } from "react";

export type ColumnProps<T> = {
  title: React.ReactNode;
  key: Extract<keyof T, string>;
  render?: (val: T) => React.ReactNode;
}

export type TableBaseProps<T> = {
  columns: ColumnProps<T>[];
  data: T[];
}

export default function TableBase<T>({ columns, data }: TableBaseProps<T>) {
  return (
    <div className={`glass rounded-xl overflow-hidden`}>
      <div className="overflow-x-auto">
        <table className={`w-full`}>
          <thead>
            <tr className="border-b border-white/10">
              {columns.map((col, index) => (
                <th key={index} className="text-left p-4 text-sm font-medium text-white/60">
                  {col.title}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, index) => (
              <tr key={index} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                {columns.map((col, colIndex) => (
                  <td key={colIndex} className="p-4">
                    {col.render ? col.render(row) : (row as any)[col.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}


