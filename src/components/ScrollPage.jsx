import { ScrollStack, ScrollStackItem } from './../animated/Components/ScrollStack/ScrollStack'

const ScrollPage = () => {
  return (
    <section className="h-500px">
      <ScrollStack>
        <ScrollStackItem className="min-h-screen flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold">Card 1</h2>
          <p>This is the first card in the stack</p>
        </ScrollStackItem>
        <ScrollStackItem className="min-h-screen flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold">Card 2</h2>
          <p>This is the second card in the stack</p>
        </ScrollStackItem>
        <ScrollStackItem className="min-h-screen flex flex-col items-center justify-center">
          <h2 className="text-4xl font-bold">Card 3</h2>
          <p>This is the third card in the stack</p>
        </ScrollStackItem>
      </ScrollStack>
    </section>
  );
};

export default ScrollPage;
