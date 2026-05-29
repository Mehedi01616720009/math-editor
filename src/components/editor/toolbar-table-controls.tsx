import { Editor } from "@tiptap/react";
import {
    Popover,
    PopoverTrigger,
    PopoverContent,
} from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { Table, Columns3, Rows3, Trash, TableProperties } from "lucide-react";

export function ToolbarTableControls({
    editor,
    isTableActive,
}: {
    editor: Editor;
    isTableActive: boolean;
}) {
    const e = editor as any;
    return (
        <Popover>
            <PopoverTrigger asChild>
                <Button type="button" variant="ghost" className="size-8">
                    <Table className="h-4 w-4" />
                </Button>
            </PopoverTrigger>
            <PopoverContent className="w-fit">
                <div className="grid grid-cols-2 gap-2">
                    <Button
                        type="button"
                        className="justify-start"
                        variant="ghost"
                        size="sm"
                        onClick={() =>
                            e
                                .chain()
                                .focus()
                                .insertTable({
                                    rows: 3,
                                    cols: 3,
                                    withHeaderRow: true,
                                })
                                .run()
                        }
                    >
                        <TableProperties className="h-4 w-4 mr-2" />
                        Insert Table
                    </Button>
                    {isTableActive && (
                        <>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e
                                        .chain()
                                        .focus()
                                        .addColumnBefore()
                                        .run()
                                }
                                disabled={!e.can().addColumnBefore()}
                            >
                                <Columns3 className="h-4 w-4 mr-2" />
                                Add Column Left
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e
                                        .chain()
                                        .focus()
                                        .addColumnAfter()
                                        .run()
                                }
                                disabled={!e.can().addColumnAfter()}
                            >
                                <Columns3 className="h-4 w-4 mr-2 rotate-180" />
                                Add Column Right
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e.chain().focus().deleteColumn().run()
                                }
                                disabled={!e.can().deleteColumn()}
                            >
                                <Trash className="h-4 w-4 mr-2" />
                                Delete Column
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e.chain().focus().addRowBefore().run()
                                }
                                disabled={!e.can().addRowBefore()}
                            >
                                <Rows3 className="h-4 w-4 mr-2" />
                                Add Row Above
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e.chain().focus().addRowAfter().run()
                                }
                                disabled={!e.can().addRowAfter()}
                            >
                                <Rows3 className="h-4 w-4 mr-2 rotate-180" />
                                Add Row Below
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e.chain().focus().deleteRow().run()
                                }
                                disabled={!e.can().deleteRow()}
                            >
                                <Trash className="h-4 w-4 mr-2" />
                                Delete Row
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e
                                        .chain()
                                        .focus()
                                        .toggleHeaderColumn()
                                        .run()
                                }
                                disabled={!e.can().toggleHeaderColumn()}
                            >
                                Toggle Header Column
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e
                                        .chain()
                                        .focus()
                                        .toggleHeaderRow()
                                        .run()
                                }
                                disabled={!e.can().toggleHeaderRow()}
                            >
                                Toggle Header Row
                            </Button>
                            <Button
                                type="button"
                                className="justify-start"
                                variant="ghost"
                                size="sm"
                                onClick={() =>
                                    e
                                        .chain()
                                        .focus()
                                        .toggleHeaderCell()
                                        .run()
                                }
                                disabled={!e.can().toggleHeaderCell()}
                            >
                                Toggle Header Cell
                            </Button>
                            <Button
                                type="button"
                                variant="destructive"
                                size="sm"
                                onClick={() =>
                                    e.chain().focus().deleteTable().run()
                                }
                                disabled={!e.can().deleteTable()}
                                className="col-span-2"
                            >
                                Delete Table
                            </Button>
                        </>
                    )}
                </div>
            </PopoverContent>
        </Popover>
    );
}
