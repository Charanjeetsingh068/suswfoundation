import { Fragment } from 'react';

/** A title cut into words, so each can rise into place. It still reads as one line. */
export default function Words({ children }: { children: string }) {
  return (
    <>
      {children.split(' ').map((word, i) => (
        <Fragment key={i}>{i > 0 && ' '}<span className="word"><span>{word}</span></span></Fragment>
      ))}
    </>
  );
}
