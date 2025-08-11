import styled from "@emotion/styled";
import { useCallback, useState } from "react";

const Wrapper = styled.div`
  font-size: 15px;
  padding: 24px 32px;
`;

const Header = styled.header`
  line-height: 1.8;
  margin-bottom: 16px;

  h1 {
    font-size: inherit;
    margin: 0;
  }

  p {
    margin: 0;
  }
`;

const Columns = styled.div`
  display: flex;
  gap: 24px;
`;

const Textarea = styled.textarea`
  width: 600px;
  height: 600px;
  font-size: inherit;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 10px;
`;

const Navigation = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
`;

const Input = styled.input`
  width: 100%;
  font-size: inherit;
  margin-top: 4px;
  border: 1px solid #ccc;
  border-radius: 4px;
  padding: 10px;
  box-sizing: border-box;
`;

const Button = styled.button`
  width: 100%;
  margin-top: 4px;
  border: none;
  border-radius: 4px;
  padding: 10px;
  background: #eee;

  &:hover {
    background: #ccc;
  }
`;

const deleteCommand = (latex_content: string, command: string): string => {
  const result: string[] = [];
  let i = 0;
  const n = latex_content.length;
  const start_token = `\\${command}{`;

  while (i < n) {
    // \command{ の開始をチェック
    if (latex_content.slice(i, i + start_token.length) === start_token) {
      i += start_token.length;

      const content_start_index = i;
      // 中括弧の深さを追跡するためのカウンタ
      let brace_level = 1;

      // 閉じ括弧を探す
      while (i < n && brace_level > 0) {
        if (latex_content[i] === "{") {
          brace_level += 1;
        } else if (latex_content[i] === "}") {
          brace_level -= 1;
        }
        i += 1;
      }

      // 中身だけを result に追加
      const content = latex_content.slice(content_start_index, i - 1);
      result.push(content);
    } else {
      // \command{ 以外の場合はそのまま追加
      result.push(latex_content[i]);
      i += 1;
    }
  }

  return result.join("");
};

const replaceCommand = (
  latex_content: string,
  command: string,
  afterCommand: string
): string => {
  return latex_content.replace(
    new RegExp(`\\\\${command}{`, "g"),
    `\\${afterCommand}{`
  );
};

const App = () => {
  const [content, setContent] = useState("");
  const [beforeCommand, setBeforeCommand] = useState("");
  const [afterCommand, setAfterCommand] = useState("");

  const replace = useCallback(() => {
    const trimedBefore = beforeCommand.trim();
    const trimedAfter = afterCommand.trim();

    if (trimedBefore === "") {
      return;
    }
    console.log(trimedBefore, trimedAfter);

    const result =
      trimedAfter === ""
        ? deleteCommand(content, trimedBefore)
        : replaceCommand(content, trimedBefore, trimedAfter);
    setContent(result);
  }, [content, beforeCommand, afterCommand]);

  return (
    <Wrapper>
      <Header>
        <h1>LaTeX のコマンドを置換する Web ツール</h1>
        <p>
          LaTeX のコマンドを置換します．執筆途中に {"\\red{...}"}{" "}
          等と入れておいて，投稿／提出前に削除するような用途を想定しています．
        </p>
      </Header>

      <Columns>
        <Textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <Navigation>
          <div>
            置換前
            <Input
              type="text"
              placeholder="red"
              value={beforeCommand}
              onChange={(e) => setBeforeCommand(e.target.value)}
            />
          </div>
          <div>
            置換後（空にすると削除します）
            <Input
              type="text"
              value={afterCommand}
              onChange={(e) => setAfterCommand(e.target.value)}
            />
          </div>
          <div>
            <Button onClick={replace}>置換</Button>
          </div>
        </Navigation>
      </Columns>
    </Wrapper>
  );
};

export default App;
